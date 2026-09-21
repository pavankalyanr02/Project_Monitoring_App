import json
import logging
import sys
from typing import Any, Dict, List, Optional
from fastapi import HTTPException
from sqlalchemy.orm import Session

from ..config import settings
from ..models.project import Project
from ..models.risk import Risk
from ..schemas.risk import RiskAnalysisSummary, RiskCreate, RiskDistributionItem, RiskUpdate

logger = logging.getLogger(__name__)

# Add ML directory to sys.path to access ml.src modules cleanly
ml_root_str = str(settings.ML_PATH)
if ml_root_str not in sys.path:
    sys.path.insert(0, ml_root_str)


def run_ml_risk_assessment(project: Project) -> Dict[str, Any]:
    """
    Evaluates project risk using ML predictor if available,
    or early warning heuristics from ml/src/risk/.
    """
    snapshot = {
        "project_id": project.project_id or str(project.id),
        "project_name": project.name,
        "agency": project.agency or "General",
        "state": project.state or "National",
        "snapshot_month": project.snapshot_month or "2026-07",
        "start_date": project.start_date or "2024-01",
        "target_completion_date": project.target_completion_date or "2026-12",
        "revised_completion_date": project.revised_completion_date,
        "original_cost": project.original_cost or 100.0,
        "revised_cost": project.revised_cost or project.original_cost or 100.0,
        "cumulative_expenditure": project.cumulative_expenditure or 0.0,
        "physical_progress": project.progress or 0.0,
    }

    # 1. Attempt using trained ML predictor
    try:
        from src.prediction.predictor import predict_project_risk
        res = predict_project_risk(snapshot)
        if "risk_level" in res and isinstance(res["risk_level"], str):
            res["risk_level"] = res["risk_level"].capitalize()
        return res
    except Exception as ml_err:
        logger.debug(f"Full ML predictor model not loaded ({ml_err}), using ML early warning rules.")

    # 2. Rule-based assessment based on ml/src/risk/early_warning.py & risk_scorer.py
    progress = float(project.progress or 0.0)
    original_cost = float(project.original_cost or 1.0)
    expenditure = float(project.cumulative_expenditure or 0.0)
    revised_cost = float(project.revised_cost or original_cost)

    spend_ratio = min(2.0, expenditure / original_cost) if original_cost > 0 else 0.0
    progress_gap = spend_ratio - (progress / 100.0)

    # Calculate probabilities
    cost_probability = 0.1
    if revised_cost > original_cost:
        cost_probability += 0.4
    if progress_gap > 0.2:
        cost_probability += 0.35

    time_probability = 0.1
    if project.status == "Delayed" or project.revised_completion_date:
        time_probability += 0.45
    if progress < 30 and (project.start_date and "2024" in project.start_date):
        time_probability += 0.3

    cost_probability = min(0.95, cost_probability)
    time_probability = min(0.95, time_probability)

    # Score risk (0 to 100)
    score = round(max(0.0, min(100.0, 50.0 * cost_probability + 50.0 * time_probability)), 1)
    if score < 25:
        level = "Low"
    elif score < 50:
        level = "Medium"
    elif score < 75:
        level = "High"
    else:
        level = "Critical"

    warnings = []
    factors = []
    if cost_probability >= 0.70:
        warnings.append("High probability of cost overrun.")
    if time_probability >= 0.70:
        warnings.append("High probability of schedule overrun.")
    if progress_gap >= 0.20:
        warnings.append("Expenditure is significantly ahead of physical progress.")
        factors.append("High expenditure relative to physical progress is associated with higher predicted risk.")
    if progress < 25 and project.status != "Planning":
        warnings.append("Project progress has shown limited movement.")
        factors.append("Recent physical progress is slow, which is associated with higher predicted risk.")

    return {
        "project_id": snapshot["project_id"],
        "cost_risk": round(cost_probability, 4),
        "time_risk": round(time_probability, 4),
        "risk_score": score,
        "risk_level": level,
        "warnings": warnings,
        "risk_factors": factors,
    }


def get_all_risks(db: Session) -> List[Risk]:
    return db.query(Risk).order_by(Risk.risk_score.desc()).all()


def get_project_risks(db: Session, project_id: int) -> List[Risk]:
    return db.query(Risk).filter(Risk.project_id == project_id).all()


def evaluate_and_record_project_risk(db: Session, project_id: int) -> Risk:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail=f"Project with ID {project_id} not found")

    assessment = run_ml_risk_assessment(project)

    risk_level = assessment.get("risk_level", "Low")
    if isinstance(risk_level, str):
        risk_level = risk_level.capitalize()

    # Update project risk level
    project.risk_level = risk_level

    # Find existing or create new risk record
    risk_rec = db.query(Risk).filter(Risk.project_id == project_id).first()
    if not risk_rec:
        risk_rec = Risk(project_id=project_id)
        db.add(risk_rec)

    risk_rec.risk_level = risk_level
    risk_rec.risk_score = assessment.get("risk_score", 0.0)
    risk_rec.cost_risk = assessment.get("cost_risk", 0.0)
    risk_rec.time_risk = assessment.get("time_risk", 0.0)
    risk_rec.warnings = json.dumps(assessment.get("warnings", []))
    risk_rec.factors = json.dumps(assessment.get("risk_factors", assessment.get("factors", [])))

    db.commit()
    db.refresh(risk_rec)
    db.refresh(project)
    return risk_rec


def evaluate_all_projects_risk(db: Session) -> Dict[str, Any]:
    projects = db.query(Project).all()
    count = 0
    for project in projects:
        try:
            evaluate_and_record_project_risk(db, project.id)
            count += 1
        except Exception as e:
            logger.warning(f"Error evaluating risk for project {project.id}: {e}")
    return {"evaluated": count, "total": len(projects), "message": f"Successfully evaluated risk for {count} projects"}


def get_risk_analysis_summary(db: Session) -> RiskAnalysisSummary:
    projects = db.query(Project).all()
    total = len(projects)

    counts = {"Low": 0, "Medium": 0, "High": 0, "Critical": 0}
    for p in projects:
        lvl = (p.risk_level or "Low").capitalize()
        if lvl in counts:
            counts[lvl] += 1
        else:
            counts["Medium"] += 1

    distribution = [
        RiskDistributionItem(name="Low", value=counts["Low"]),
        RiskDistributionItem(name="Medium", value=counts["Medium"]),
        RiskDistributionItem(name="High", value=counts["High"]),
        RiskDistributionItem(name="Critical", value=counts["Critical"]),
    ]

    return RiskAnalysisSummary(
        distribution=distribution,
        total_projects=total,
        low_risk_count=counts["Low"],
        medium_risk_count=counts["Medium"],
        high_risk_count=counts["High"],
        critical_risk_count=counts["Critical"],
        high_or_critical_count=counts["High"] + counts["Critical"],
    )


def create_risk(db: Session, risk_in: RiskCreate) -> Risk:
    data = risk_in.model_dump(by_alias=False, exclude_unset=True)
    if "projectId" in data:
        data["project_id"] = data.pop("projectId")
    if isinstance(data.get("factors"), (list, dict)):
        data["factors"] = json.dumps(data["factors"])
    if isinstance(data.get("warnings"), (list, dict)):
        data["warnings"] = json.dumps(data["warnings"])

    risk = Risk(**data)
    db.add(risk)
    db.commit()
    db.refresh(risk)
    return risk


def update_risk(db: Session, risk_id: int, risk_in: RiskUpdate) -> Risk:
    risk = db.query(Risk).filter(Risk.id == risk_id).first()
    if not risk:
        raise HTTPException(status_code=404, detail=f"Risk with ID {risk_id} not found")

    data = risk_in.model_dump(by_alias=False, exclude_unset=True)
    for k, v in data.items():
        if v is not None:
            if k in ("factors", "warnings") and isinstance(v, (list, dict)):
                v = json.dumps(v)
            setattr(risk, k, v)

    db.commit()
    db.refresh(risk)
    return risk


def delete_risk(db: Session, risk_id: int) -> bool:
    risk = db.query(Risk).filter(Risk.id == risk_id).first()
    if not risk:
        raise HTTPException(status_code=404, detail=f"Risk with ID {risk_id} not found")
    db.delete(risk)
    db.commit()
    return True
