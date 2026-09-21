import json
from typing import Any, List, Optional
from pydantic import BaseModel, Field, field_validator


class RiskBase(BaseModel):
    project_id: int = Field(..., alias="projectId")
    risk_level: Optional[str] = Field(default="Low", alias="riskLevel")
    risk_score: Optional[float] = Field(default=0.0, alias="riskScore")
    cost_risk: Optional[float] = Field(default=0.0, alias="costRisk")
    time_risk: Optional[float] = Field(default=0.0, alias="timeRisk")
    factors: Optional[Any] = None
    warnings: Optional[Any] = None

    class Config:
        populate_by_name = True
        from_attributes = True


class RiskCreate(RiskBase):
    pass


class RiskUpdate(BaseModel):
    risk_level: Optional[str] = Field(default=None, alias="riskLevel")
    risk_score: Optional[float] = Field(default=None, alias="riskScore")
    cost_risk: Optional[float] = Field(default=None, alias="costRisk")
    time_risk: Optional[float] = Field(default=None, alias="timeRisk")
    factors: Optional[Any] = None
    warnings: Optional[Any] = None

    class Config:
        populate_by_name = True
        from_attributes = True


class RiskResponse(BaseModel):
    id: int
    project_id: int
    risk_level: str
    risk_score: float
    cost_risk: float
    time_risk: float
    factors: Optional[Any] = None
    warnings: Optional[Any] = None
    created_at: Optional[Any] = None
    riskLevel: Optional[str] = None

    @field_validator("warnings", "factors", mode="before")
    @classmethod
    def parse_json_list(cls, v):
        if isinstance(v, str):
            try:
                parsed = json.loads(v)
                if isinstance(parsed, list):
                    return parsed
                return [str(parsed)]
            except Exception:
                return [v] if v.strip() else []
        elif isinstance(v, list):
            return v
        return []

    @classmethod
    def from_orm_custom(cls, obj):
        res = cls.model_validate(obj)
        res.riskLevel = res.risk_level
        return res

    class Config:
        populate_by_name = True
        from_attributes = True


class RiskDistributionItem(BaseModel):
    name: str  # "Low", "Medium", "High", "Critical"
    value: int


class RiskAnalysisSummary(BaseModel):
    distribution: List[RiskDistributionItem]
    total_projects: int
    low_risk_count: int
    medium_risk_count: int
    high_risk_count: int
    critical_risk_count: int
    high_or_critical_count: int
