from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from ..controllers import project_controller, risk_controller
from ..database.database import get_db
from ..schemas.project import ProjectCreate, ProjectResponse, ProjectUpdate
from ..schemas.risk import RiskResponse

router = APIRouter(prefix="/projects", tags=["Projects"])


@router.get("", response_model=List[ProjectResponse])
def list_projects(
    search: Optional[str] = Query(None, description="Search term for project name, state, city, agency"),
    status: Optional[str] = Query(None, description="Filter by status (Active, Completed, Delayed, Planning)"),
    risk_level: Optional[str] = Query(None, alias="riskLevel", description="Filter by risk level (Low, Medium, High, Critical)"),
    state: Optional[str] = Query(None, description="Filter by state"),
    city: Optional[str] = Query(None, description="Filter by city"),
    skip: int = Query(0, ge=0),
    limit: Optional[int] = Query(None, ge=1),
    db: Session = Depends(get_db),
):
    projects = project_controller.get_all_projects(
        db,
        search=search,
        status=status,
        risk_level=risk_level,
        state=state,
        city=city,
        skip=skip,
        limit=limit,
    )
    return [ProjectResponse.model_validate(p) for p in projects]


@router.get("/{project_id}", response_model=ProjectResponse)
def get_single_project(project_id: int, db: Session = Depends(get_db)):
    project = project_controller.get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail=f"Project with ID {project_id} not found")
    return ProjectResponse.model_validate(project)


@router.post("", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_new_project(project_in: ProjectCreate, db: Session = Depends(get_db)):
    new_project = project_controller.create_project(db, project_in)
    return ProjectResponse.model_validate(new_project)


@router.put("/{project_id}", response_model=ProjectResponse)
def update_existing_project(project_id: int, project_in: ProjectUpdate, db: Session = Depends(get_db)):
    updated = project_controller.update_project(db, project_id, project_in)
    return ProjectResponse.model_validate(updated)


@router.delete("/{project_id}")
def delete_single_project(project_id: int, db: Session = Depends(get_db)):
    project_controller.delete_project(db, project_id)
    return {"message": f"Project {project_id} successfully deleted", "success": True}


@router.post("/evaluate-all-risks")
def evaluate_all_projects_risk_endpoint(db: Session = Depends(get_db)):
    """
    Evaluates ML risk for all projects in the database and updates their risk levels.
    """
    return risk_controller.evaluate_all_projects_risk(db)


@router.post("/{project_id}/evaluate-risk", response_model=RiskResponse)
def evaluate_project_risk_endpoint(project_id: int, db: Session = Depends(get_db)):
    """
    Triggers ML risk prediction and early warning evaluation on this project snapshot,
    updates project risk_level in PostgreSQL, and records risk factor metrics.
    """
    risk = risk_controller.evaluate_and_record_project_risk(db, project_id)
    return RiskResponse.from_orm_custom(risk)


@router.post("/import-paimana")
def import_paimana_data(max_records: int = Query(50, ge=1, le=1000), db: Session = Depends(get_db)):
    """
    Imports real PAIMANA projects from processed_paimana_projects.csv into PostgreSQL.
    """
    count = project_controller.import_paimana_projects_from_csv(db, max_records=max_records)
    return {"imported": count, "message": f"Successfully imported {count} projects from PAIMANA dataset."}
