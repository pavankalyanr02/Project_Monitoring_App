from typing import Optional
from pydantic import BaseModel, Field, model_validator


class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    agency: Optional[str] = None
    state: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    pincode: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    status: Optional[str] = "Active"
    progress: Optional[float] = 0.0
    risk_level: Optional[str] = Field(default="Low", alias="riskLevel")
    start_date: Optional[str] = Field(default=None, alias="startDate")
    target_completion_date: Optional[str] = Field(default=None, alias="targetCompletionDate")
    revised_completion_date: Optional[str] = Field(default=None, alias="revisedCompletionDate")
    original_cost: Optional[float] = Field(default=None, alias="originalCost")
    revised_cost: Optional[float] = Field(default=None, alias="revisedCost")
    cumulative_expenditure: Optional[float] = Field(default=None, alias="cumulativeExpenditure")
    project_id: Optional[str] = Field(default=None, alias="projectId")

    class Config:
        populate_by_name = True
        from_attributes = True


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    agency: Optional[str] = None
    state: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    pincode: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    status: Optional[str] = None
    progress: Optional[float] = None
    risk_level: Optional[str] = Field(default=None, alias="riskLevel")
    start_date: Optional[str] = Field(default=None, alias="startDate")
    target_completion_date: Optional[str] = Field(default=None, alias="targetCompletionDate")
    revised_completion_date: Optional[str] = Field(default=None, alias="revisedCompletionDate")
    original_cost: Optional[float] = Field(default=None, alias="originalCost")
    revised_cost: Optional[float] = Field(default=None, alias="revisedCost")
    cumulative_expenditure: Optional[float] = Field(default=None, alias="cumulativeExpenditure")
    project_id: Optional[str] = Field(default=None, alias="projectId")

    class Config:
        populate_by_name = True
        from_attributes = True


class ProjectResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    agency: Optional[str] = None
    state: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    pincode: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    status: Optional[str] = "Active"
    progress: Optional[float] = 0.0
    risk_level: Optional[str] = "Low"
    start_date: Optional[str] = None
    target_completion_date: Optional[str] = None
    revised_completion_date: Optional[str] = None
    original_cost: Optional[float] = None
    revised_cost: Optional[float] = None
    cumulative_expenditure: Optional[float] = None
    project_id: Optional[str] = None
    # Provide frontend camelCase mirrors for seamless frontend component compatibility
    riskLevel: Optional[str] = None
    startDate: Optional[str] = None

    @model_validator(mode="after")
    def populate_camel_case(self):
        if not self.riskLevel and self.risk_level:
            self.riskLevel = self.risk_level
        if not self.startDate and self.start_date:
            self.startDate = self.start_date
        return self

    class Config:
        populate_by_name = True
        from_attributes = True
