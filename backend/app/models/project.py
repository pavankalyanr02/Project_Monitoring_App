from sqlalchemy import Column, DateTime, Float, Integer, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database.database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(String(100), nullable=True, index=True)  # External/PAIMANA ID
    name = Column(String(500), nullable=False, index=True)
    description = Column(Text, nullable=True)
    agency = Column(String(255), nullable=True)
    state = Column(String(100), nullable=True, index=True)
    city = Column(String(100), nullable=True, index=True)
    address = Column(String(500), nullable=True)
    pincode = Column(String(20), nullable=True, index=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    status = Column(String(50), default="Active", index=True)  # Active, Completed, Delayed, Planning
    progress = Column(Float, default=0.0)
    risk_level = Column(String(50), default="Low", index=True)  # Low, Medium, High, Critical
    start_date = Column(String(50), nullable=True)
    target_completion_date = Column(String(50), nullable=True)
    revised_completion_date = Column(String(50), nullable=True)
    original_cost = Column(Float, nullable=True)
    revised_cost = Column(Float, nullable=True)
    cumulative_expenditure = Column(Float, nullable=True)
    snapshot_month = Column(String(50), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    # Relationships
    alerts = relationship("Alert", back_populates="project", cascade="all, delete-orphan")
    risks = relationship("Risk", back_populates="project", cascade="all, delete-orphan")
