from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database.database import Base


class Risk(Base):
    __tablename__ = "risks"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"), nullable=False, index=True)
    risk_level = Column(String(50), default="Low")  # Low, Medium, High, Critical
    risk_score = Column(Float, default=0.0)
    cost_risk = Column(Float, default=0.0)
    time_risk = Column(Float, default=0.0)
    factors = Column(Text, nullable=True)  # JSON or newline-separated list
    warnings = Column(Text, nullable=True)  # JSON or newline-separated list
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    project = relationship("Project", back_populates="risks")
