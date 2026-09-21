from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..controllers import analytics_controller
from ..database.database import get_db
from ..schemas.analytics import AnalyticsOverview, CityProgressItem, StateProgressItem

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/overview", response_model=AnalyticsOverview)
def get_analytics_overview(db: Session = Depends(get_db)):
    """
    Returns high-level project KPIs, progress distributions by city and state,
    and risk levels.
    """
    return analytics_controller.get_analytics_overview(db)


@router.get("/state-progress", response_model=List[StateProgressItem])
def get_state_progress(db: Session = Depends(get_db)):
    overview = analytics_controller.get_analytics_overview(db)
    return overview.state_progress


@router.get("/city-progress", response_model=List[CityProgressItem])
def get_city_progress(db: Session = Depends(get_db)):
    overview = analytics_controller.get_analytics_overview(db)
    return overview.city_progress
