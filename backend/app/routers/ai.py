from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..controllers import ai_controller
from ..database.database import get_db
from ..schemas.ai import AIAskRequest, AIAskResponse

router = APIRouter(prefix="/ai", tags=["AI Intelligence"])


@router.post("/ask", response_model=AIAskResponse)
def ask_question(request: AIAskRequest, db: Session = Depends(get_db)):
    """
    Asks the AI assistant questions about monitored infrastructure projects.
    Integrates with RAG pipeline if configured or queries the PostgreSQL project repository.
    """
    result = ai_controller.ask_project_intelligence(
        db,
        question=request.question,
        project_id=request.project_id,
        top_k=request.top_k or 5,
    )
    return AIAskResponse(
        answer=result.get("answer", ""),
        sources=result.get("sources", []),
        retrieved_chunks=result.get("retrieved_chunks", []),
        project_data=result.get("project_data"),
        risk_context=result.get("risk_context"),
    )
