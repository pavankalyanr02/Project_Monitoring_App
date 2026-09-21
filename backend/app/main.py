import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .database.database import Base, SessionLocal, engine
from .database.seed import seed_database
from .routers import alerts, analytics, auth, projects, risks, ai

# Setup Logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("paimana_backend")


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Create tables in PostgreSQL (pgAdmin) and seed initial data
    logger.info("Initializing PostgreSQL database schema...")
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("PostgreSQL tables successfully created or verified.")

        # Seed initial data
        db = SessionLocal()
        try:
            seed_database(db)
        finally:
            db.close()
    except Exception as e:
        logger.error(f"Error during database initialization or seeding: {e}")

    yield

    # Shutdown
    logger.info("Shutting down PAIMANA Backend.")


app = FastAPI(
    title=settings.APP_NAME,
    description="AI-powered infrastructure project monitoring system with PostgreSQL / pgAdmin integration",
    version=settings.APP_VERSION,
    lifespan=lifespan,
)

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Main /api router
api_router = FastAPI().router

api_router.include_router(auth.router)
api_router.include_router(projects.router)
api_router.include_router(alerts.router)
api_router.include_router(risks.router)
api_router.include_router(analytics.router)
api_router.include_router(ai.router)

app.include_router(api_router, prefix="/api")


@app.get("/")
def root():
    return {
        "message": "PAIMANA Backend is running with PostgreSQL",
        "version": settings.APP_VERSION,
        "database": f"PostgreSQL ({settings.POSTGRES_DB})",
        "docs": "/docs",
    }


@app.get("/api")
def api_root():
    return {
        "message": "PAIMANA API v1",
        "endpoints": {
            "auth": "/api/auth/login",
            "projects": "/api/projects",
            "alerts": "/api/alerts",
            "risks": "/api/risks",
            "analytics": "/api/analytics/overview",
            "ai": "/api/ai/ask",
        }
    }