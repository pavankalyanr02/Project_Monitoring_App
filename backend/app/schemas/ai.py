from typing import Any, List, Optional
from pydantic import BaseModel


class AIAskRequest(BaseModel):
    question: str
    project_id: Optional[str] = None
    top_k: Optional[int] = 5


class AIAskResponse(BaseModel):
    answer: str
    sources: List[dict] = []
    retrieved_chunks: List[dict] = []
    project_data: Optional[List[dict]] = None
    risk_context: Optional[dict] = None
