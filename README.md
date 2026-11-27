# PAIMANA
### Integrated Project Monitoring & Predictive Analytics Platform

A web-based platform for monitoring infrastructure projects, tracking performance, analyzing risks and supporting data-driven decision-making.

**Live Application:** [https://project-monitoring-app-virid.vercel.app](https://project-monitoring-app-virid.vercel.app)

**API Documentation:** [View API Documentation](https://paimana-backend-gs60.onrender.com/docs)

---

## About the Project

PAIMANA provides a centralized workspace for monitoring infrastructure projects. It brings together project progress tracking, budget monitoring, risk assessment and performance analytics.

The platform incorporates machine learning-based risk evaluation to help identify potential cost overruns and schedule delays, providing useful insights for project monitoring.

## Features

- **Project Dashboard** — Overview of project progress and portfolio performance.
- **Project Management** — Create, view, update and manage projects.
- **Budget Monitoring** — Track expenditure and budget utilization.
- **Risk Analysis** — Evaluate potential cost and schedule risks.
- **Early Warning System** — Identify potential project delays and cost overruns.
- **Alerts Management** — Monitor project notifications and risk updates.
- **Analytics** — Visualize project performance and progress.
- **Authentication** — Role-based access to application features.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL, Neon |
| Machine Learning | Python, Scikit-learn |
| API Communication | REST API, Axios |
| Deployment | Vercel, Render |

## System Architecture

```text
             React Frontend
                   |
                   v
             FastAPI Backend
                   |
          +--------+--------+
          |                 |
          v                 v
      PostgreSQL       ML Risk Engine
          |                 |
          +--------+--------+
                   |
                   v
          Project Insights
          and Risk Analysis
```

## Running Locally

### Prerequisites

- Node.js
- Python 3.10+
- PostgreSQL

### Clone the repository

```bash
git clone https://github.com/pavankalyanr02/Project_Monitoring_App.git
cd Project_Monitoring_App
```

### Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `backend/.env.example` and configure the required environment variables.

Start the backend:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 5000
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Deployment

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |

## Project Details

**Project Title:** Use-Case Analysis and Design of a Web-Based Integrated Project Monitoring Platform

**Developer:** Pavan Kalyan R

**Institution:** RNS Institute of Technology, Bengaluru

**Program:** Master of Computer Applications (MCA)

---

*PAIMANA — Turning project data into actionable insights.*