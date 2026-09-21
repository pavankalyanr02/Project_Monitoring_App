import uvicorn
import os
import sys
from pathlib import Path

# Ensure backend directory is on sys.path
backend_dir = Path(__file__).resolve().parent
sys.path.insert(0, str(backend_dir))

if __name__ == "__main__":
    from app.config import settings
    port = int(os.environ.get("PORT", settings.PORT))
    host = os.environ.get("HOST", settings.HOST)
    reload = os.environ.get("ENVIRONMENT", "development").lower() != "production" and settings.DEBUG
    print(f"Starting PAIMANA Backend on http://{host}:{port} (reload={reload})")
    uvicorn.run("app.main:app", host=host, port=port, reload=reload)
