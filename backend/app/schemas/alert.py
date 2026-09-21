from typing import Optional
from pydantic import BaseModel, Field, model_validator


class AlertBase(BaseModel):
    project_id: Optional[int] = Field(default=None, alias="projectId")
    type: Optional[str] = "info"
    title: str
    message: str
    read: Optional[bool] = False
    created_at: Optional[str] = Field(default=None, alias="createdAt")

    class Config:
        populate_by_name = True
        from_attributes = True


class AlertCreate(AlertBase):
    pass


class AlertUpdate(BaseModel):
    type: Optional[str] = None
    title: Optional[str] = None
    message: Optional[str] = None
    read: Optional[bool] = None

    class Config:
        populate_by_name = True
        from_attributes = True


class AlertResponse(BaseModel):
    id: int
    project_id: Optional[int] = None
    type: str
    title: str
    message: str
    read: bool = False
    created_at: Optional[str] = None
    createdAt: Optional[str] = None

    @model_validator(mode="after")
    def populate_camel_case(self):
        if not self.createdAt and self.created_at:
            self.createdAt = self.created_at
        return self

    class Config:
        populate_by_name = True
        from_attributes = True
