from fastapi import FastAPI

app = FastAPI(
    title="PAIMANA Project Monitoring API",
    description="AI-powered infrastructure project monitoring system",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "PAIMANA Backend is running"
    }