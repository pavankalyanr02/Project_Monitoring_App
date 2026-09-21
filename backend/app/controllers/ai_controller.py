import logging
import sys
from typing import Any, Dict, Optional
from sqlalchemy.orm import Session

from ..config import settings
from ..models.project import Project

logger = logging.getLogger(__name__)

# Add ai directory to sys.path
ai_root_str = str(settings.AI_PATH)
if ai_root_str not in sys.path:
    sys.path.insert(0, ai_root_str)


def ask_project_intelligence(
    db: Session,
    question: str,
    project_id: Optional[str] = None,
    top_k: int = 5
) -> Dict[str, Any]:
    """
    Answers questions about infrastructure projects using RAG pipeline if configured,
    or direct project database intelligence.
    """
    # 1. Retrieve project data from database if a project is targeted
    project_data = []
    if project_id:
        proj = db.query(Project).filter(
            (Project.id == int(project_id)) if project_id.isdigit() else (Project.project_id == project_id)
        ).first()
        if proj:
            project_data.append({
                "project_id": proj.project_id or str(proj.id),
                "project_name": proj.name,
                "agency": proj.agency or "National Agency",
                "state": proj.state,
                "start_date": proj.start_date,
                "target_completion_date": proj.target_completion_date,
                "revised_completion_date": proj.revised_completion_date,
                "original_cost": proj.original_cost,
                "revised_cost": proj.revised_cost,
                "cumulative_expenditure": proj.cumulative_expenditure,
                "physical_progress": proj.progress,
                "risk_level": proj.risk_level,
                "status": proj.status,
            })

    # 2. Try RAG pipeline
    try:
        from src.rag.pipeline import RAGPipeline
        # If vector store / retriever exists
        from src.retrieval.retriever import RAGRetriever
        from src.vectorstore.store import VectorStore
        from src.embeddings.embedder import DocumentEmbedder
        from src.llm.client import GroqClient

        embedder = DocumentEmbedder()
        store = VectorStore()
        retriever = RAGRetriever(store, embedder)
        llm = GroqClient() if settings.GROQ_API_KEY else None
        pipeline = RAGPipeline(retriever=retriever, llm_client=llm)

        result = pipeline.ask(
            question=question,
            top_k=top_k,
            project_id=project_id,
            project_data=project_data if project_data else None,
        )
        return result
    except Exception as rag_err:
        logger.debug(f"Direct RAG pipeline unavailable ({rag_err}), providing database intelligence response.")

    # 3. Fallback: Intelligent direct response based on database context
    if project_data:
        p = project_data[0]
        answer = (
            f"Information for Project '{p['project_name']}' (ID: {p['project_id']}):\n"
            f"- Status: {p['status']} with {p['physical_progress']}% physical progress.\n"
            f"- Location: {p['state']} (Agency: {p['agency']}).\n"
            f"- Original Cost: ₹{p['original_cost']} Cr | Revised Cost: ₹{p['revised_cost']} Cr.\n"
            f"- Cumulative Expenditure: ₹{p['cumulative_expenditure']} Cr.\n"
            f"- Target Completion: {p['target_completion_date'] or 'N/A'} (Revised: {p['revised_completion_date'] or 'N/A'}).\n"
            f"- Assessed Risk Level: {p['risk_level']}."
        )
    else:
        # General question
        total = db.query(Project).count()
        critical = db.query(Project).filter(Project.risk_level == "Critical").count()
        delayed = db.query(Project).filter(Project.status == "Delayed").count()
        answer = (
            f"The PAIMANA Monitoring System is currently tracking {total} infrastructure projects. "
            f"There are currently {critical} projects assessed at Critical Risk and {delayed} projects marked as Delayed. "
            f"You can query a specific project by providing its project ID or name."
        )

    return {
        "answer": answer,
        "sources": [{"source": "PostgreSQL Database", "table": "projects"}],
        "retrieved_chunks": [],
        "project_data": project_data,
        "risk_context": None,
    }
