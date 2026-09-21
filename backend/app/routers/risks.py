from typing import List, Optional, Union
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from ..controllers import risk_controller
from ..database.database import get_db
from ..schemas.risk import RiskAnalysisSummary, RiskCreate, RiskResponse, RiskUpdate

router = APIRouter(prefix="/risks", tags=["Risks"])


@router.get("/summary", response_model=RiskAnalysisSummary)
def get_risk_summary(db: Session = Depends(get_db)):
    """
    Returns risk breakdown distribution (Low, Medium, High, Critical)
    and overall project risk statistics.
    """
    return risk_controller.get_risk_analysis_summary(db)


@router.get("", response_model=Union[RiskAnalysisSummary, List[RiskResponse]])
def get_risk_analysis(
    summary: bool = Query(False, description="Set to true to get risk distribution summary"),
    db: Session = Depends(get_db)
):
    """
    Returns risk analysis. If summary=True, returns distribution chart data and counts.
    Otherwise returns list of risk assessments.
    """
    if summary:
        return risk_controller.get_risk_analysis_summary(db)

    risks = risk_controller.get_all_risks(db)
    return [RiskResponse.model_validate(r) for r in risks]


@router.get("/project/{project_id}", response_model=List[RiskResponse])
def get_project_risks_endpoint(project_id: int, db: Session = Depends(get_db)):
    risks = risk_controller.get_project_risks(db, project_id)
    return [RiskResponse.model_validate(r) for r in risks]


@router.post("", response_model=RiskResponse, status_code=status.HTTP_201_CREATED)
def create_new_risk(risk_in: RiskCreate, db: Session = Depends(get_db)):
    new_risk = risk_controller.create_risk(db, risk_in)
    return RiskResponse.model_validate(new_risk)


@router.put("/{risk_id}", response_model=RiskResponse)
def update_existing_risk(risk_id: int, risk_in: RiskUpdate, db: Session = Depends(get_db)):
    updated = risk_controller.update_risk(db, risk_id, risk_in)
    return RiskResponse.model_validate(updated)


@router.delete("/{risk_id}")
def delete_single_risk(risk_id: int, db: Session = Depends(get_db)):
    risk_controller.delete_risk(db, risk_id)
    return {"message": f"Risk {risk_id} successfully deleted", "success": True}


@router.post("/evaluate/{project_id}", response_model=RiskResponse)
def trigger_project_evaluation(project_id: int, db: Session = Depends(get_db)):
    """
    Evaluates project risk using ML models / early warning heuristics,
    updates project status and returns updated risk assessment.
    """
    risk = risk_controller.evaluate_and_record_project_risk(db, project_id)
    return RiskResponse.model_validate(risk)
