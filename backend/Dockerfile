# PAIMANA Backend Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies for PostgreSQL and ML libraries
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install Python requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend application code
COPY . .

# Copy ML models and Data directories if present at root level in multi-context
# Default environment
ENV HOST=0.0.0.0
ENV PORT=5000
ENV ENVIRONMENT=production

EXPOSE 5000

CMD ["python", "run.py"]
