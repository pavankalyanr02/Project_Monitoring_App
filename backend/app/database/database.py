import logging
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from ..config import settings

logger = logging.getLogger(__name__)

Base = declarative_base()


def ensure_postgres_database_exists():
    """
    Connects to the default PostgreSQL maintenance database ('postgres')
    and creates the target database (e.g. 'paimana_db') if it does not already exist.
    """
    try:
        conn = psycopg2.connect(
            host=settings.POSTGRES_HOST,
            port=settings.POSTGRES_PORT,
            user=settings.POSTGRES_USER,
            password=settings.POSTGRES_PASSWORD,
            dbname="postgres",
            connect_timeout=5,
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cur = conn.cursor()

        target_db = settings.POSTGRES_DB
        cur.execute("SELECT 1 FROM pg_database WHERE datname = %s;", (target_db,))
        exists = cur.fetchone()

        if not exists:
            logger.info(f"Database '{target_db}' does not exist. Creating it in PostgreSQL...")
            cur.execute(f'CREATE DATABASE "{target_db}";')
            logger.info(f"Database '{target_db}' successfully created!")
        else:
            logger.info(f"Database '{target_db}' already exists in PostgreSQL.")

        cur.close()
        conn.close()
    except Exception as e:
        logger.warning(f"Could not auto-create database '{settings.POSTGRES_DB}' via maintenance connection: {e}")


def get_normalized_database_url(url: str) -> str:
    if not url:
        return "sqlite:///./paimana.db"
    if url.startswith("postgres://"):
        return url.replace("postgres://", "postgresql+psycopg2://", 1)
    if url.startswith("postgresql://") and not url.startswith("postgresql+"):
        return url.replace("postgresql://", "postgresql+psycopg2://", 1)
    return url


# Only run maintenance DB creation on local development
if settings.POSTGRES_HOST in ("localhost", "127.0.0.1"):
    ensure_postgres_database_exists()

# Setup SQLAlchemy Engine
normalized_db_url = get_normalized_database_url(settings.DATABASE_URL)
try:
    engine = create_engine(
        normalized_db_url,
        pool_pre_ping=True,
        pool_size=10,
        max_overflow=20,
    )
except Exception as e:
    logger.error(f"Failed to create SQLAlchemy engine with URL {normalized_db_url}: {e}")
    # Fallback to sqlite if postgres fails
    fallback_url = "sqlite:///./paimana.db"
    logger.warning(f"Falling back to local SQLite: {fallback_url}")
    engine = create_engine(fallback_url, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
