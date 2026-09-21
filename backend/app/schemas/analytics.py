from typing import List
from pydantic import BaseModel


class StateProgressItem(BaseModel):
    state: str
    progress: int
    projectCount: int


class CityProgressItem(BaseModel):
    name: str
    progress: int
    projectCount: int


class AnalyticsOverview(BaseModel):
    total_projects: int
    active_projects: int
    completed_projects: int
    delayed_projects: int
    planning_projects: int
    average_progress: float
    low_risk_count: int
    medium_risk_count: int
    high_risk_count: int
    critical_risk_count: int
    high_or_critical_count: int
    state_progress: List[StateProgressItem]
    city_progress: List[CityProgressItem]
