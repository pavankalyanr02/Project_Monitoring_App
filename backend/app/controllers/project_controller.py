import logging
from pathlib import Path
from typing import List, Optional
import pandas as pd
from fastapi import HTTPException
from sqlalchemy import or_
from sqlalchemy.orm import Session

from ..config import settings
from ..models.project import Project
from ..schemas.project import ProjectCreate, ProjectUpdate

logger = logging.getLogger(__name__)


def get_all_projects(
    db: Session,
    search: Optional[str] = None,
    status: Optional[str] = None,
    risk_level: Optional[str] = None,
    state: Optional[str] = None,
    city: Optional[str] = None,
    skip: int = 0,
    limit: Optional[int] = None,
) -> List[Project]:
    query = db.query(Project)

    if search:
        search_pattern = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Project.name.ilike(search_pattern),
                Project.state.ilike(search_pattern),
                Project.city.ilike(search_pattern),
                Project.address.ilike(search_pattern),
                Project.pincode.ilike(search_pattern),
                Project.agency.ilike(search_pattern),
                Project.project_id.ilike(search_pattern),
            )
        )

    if status and status.lower() != "all":
        query = query.filter(Project.status.ilike(status))

    if risk_level and risk_level.lower() != "all":
        query = query.filter(Project.risk_level.ilike(risk_level))

    if state:
        query = query.filter(Project.state.ilike(state))

    if city:
        query = query.filter(Project.city.ilike(city))

    query = query.order_by(Project.id.asc())

    if skip > 0:
        query = query.offset(skip)

    if limit is not None and limit > 0:
        query = query.limit(limit)

    return query.all()


def get_project_by_id(db: Session, project_id: int) -> Optional[Project]:
    return db.query(Project).filter(Project.id == project_id).first()


def create_project(db: Session, project_in: ProjectCreate) -> Project:
    project_dict = project_in.model_dump(by_alias=False, exclude_unset=True)
    # Ensure camelCase aliases map correctly to model fields
    if "risk_level" not in project_dict and hasattr(project_in, "riskLevel") and project_in.riskLevel:
        project_dict["risk_level"] = project_in.riskLevel
    if "start_date" not in project_dict and hasattr(project_in, "startDate") and project_in.startDate:
        project_dict["start_date"] = project_in.startDate

    new_project = Project(**project_dict)
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project


def update_project(db: Session, project_id: int, project_in: ProjectUpdate) -> Project:
    project = get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail=f"Project with ID {project_id} not found")

    update_data = project_in.model_dump(by_alias=False, exclude_unset=True)
    if "riskLevel" in update_data:
        update_data["risk_level"] = update_data.pop("riskLevel")
    if "startDate" in update_data:
        update_data["start_date"] = update_data.pop("startDate")

    for field, value in update_data.items():
        if hasattr(project, field) and value is not None:
            setattr(project, field, value)

    db.commit()
    db.refresh(project)
    return project


def delete_project(db: Session, project_id: int) -> bool:
    project = get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail=f"Project with ID {project_id} not found")

    db.delete(project)
    db.commit()
    return True


def import_paimana_projects_from_csv(db: Session, csv_path: Optional[Path] = None, max_records: int = 50) -> int:
    """
    Imports real PAIMANA projects from processed_paimana_projects.csv.
    Avoids duplicate projects by checking existing project_id / name.
    """
    path = csv_path or settings.PAIMANA_CSV_PATH
    if not path.exists():
        logger.warning(f"PAIMANA CSV file not found at {path}")
        return 0

    try:
        df = pd.read_csv(path)
        # Take latest snapshot (e.g. 2026-07 or latest available)
        latest_snapshot = df["snapshot_month"].max()
        snapshot_df = df[df["snapshot_month"] == latest_snapshot].copy()

        # Coordinates dictionary for common Indian states / cities
        state_coords = {
            "Andhra Pradesh": (15.9129, 79.7400, "Amaravati"),
            "Assam": (26.2006, 92.9376, "Guwahati"),
            "Bihar": (25.0961, 85.3131, "Patna"),
            "Gujarat": (22.2587, 71.1924, "Ahmedabad"),
            "Goa": (15.2993, 74.1240, "Panaji"),
            "Jammu and Kashmir": (33.7782, 76.5762, "Srinagar"),
            "Karnataka": (15.3173, 75.7139, "Bengaluru"),
            "Kerala": (10.8505, 76.2711, "Kochi"),
            "Ladakh": (34.1526, 77.5771, "Leh"),
            "Maharashtra": (19.7515, 75.7139, "Mumbai"),
            "Manipur": (24.6637, 93.9063, "Imphal"),
            "Rajasthan": (27.0238, 74.2179, "Jaipur"),
            "Tamil Nadu": (11.1271, 78.6569, "Chennai"),
            "Delhi": (28.6139, 77.2090, "New Delhi"),
            "Uttar Pradesh": (26.8467, 80.9462, "Lucknow"),
            "West Bengal": (22.9868, 87.8550, "Kolkata"),
            "Telangana": (18.1124, 79.0193, "Hyderabad"),
        }

        imported_count = 0
        for _, row in snapshot_df.head(max_records).iterrows():
            ext_id = str(row.get("project_id"))
            existing = db.query(Project).filter(
                or_(Project.project_id == ext_id, Project.name == str(row.get("project_name")))
            ).first()
            if existing:
                continue

            state_name = str(row.get("state") or "Other")
            coords = state_coords.get(state_name, (20.5937, 78.9629, state_name))
            lat, lon, city = coords

            # Determine status & risk level from data
            progress = float(row.get("physical_progress") or 0.0)
            if progress >= 100:
                status = "Completed"
                risk_level = "Low"
            elif progress < 25:
                status = "Planning"
                risk_level = "Medium"
            elif progress < 50:
                status = "Delayed" if row.get("revised_completion_date") else "Active"
                risk_level = "High"
            else:
                status = "Active"
                risk_level = "Low"

            # Check for cost overrun
            orig_cost = float(row.get("original_cost") or 0.0) if pd.notna(row.get("original_cost")) else None
            rev_cost = float(row.get("revised_cost") or 0.0) if pd.notna(row.get("revised_cost")) else None
            if orig_cost and rev_cost and rev_cost > orig_cost:
                risk_level = "Critical" if (rev_cost / orig_cost) > 1.3 else "High"

            new_proj = Project(
                project_id=ext_id,
                name=str(row.get("project_name")),
                description=f"PAIMANA monitored infrastructure project by {row.get('agency') or 'Central Agency'}.",
                agency=str(row.get("agency") or "Government Authority"),
                state=state_name,
                city=city,
                latitude=lat,
                longitude=lon,
                status=status,
                progress=progress,
                risk_level=risk_level,
                start_date=str(row.get("start_date") or ""),
                target_completion_date=str(row.get("target_completion_date") or ""),
                revised_completion_date=str(row.get("revised_completion_date") or ""),
                original_cost=orig_cost,
                revised_cost=rev_cost,
                cumulative_expenditure=float(row.get("cumulative_expenditure") or 0.0) if pd.notna(row.get("cumulative_expenditure")) else None,
                snapshot_month=str(row.get("snapshot_month") or ""),
            )
            db.add(new_proj)
            imported_count += 1

        db.commit()
        logger.info(f"Imported {imported_count} projects from PAIMANA dataset.")
        return imported_count
    except Exception as e:
        logger.error(f"Failed to import PAIMANA projects: {e}")
        db.rollback()
        return 0
