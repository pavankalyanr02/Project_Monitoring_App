# PAIMANA Backend (FastAPI + PostgreSQL / pgAdmin)

AI-powered backend for the **PAIMANA Infrastructure Project Monitoring System**, providing REST APIs for authentication, projects management, alerts, risk analysis, analytics, and project intelligence.

---

## Architecture & Features

- **FastAPI Framework**: High-performance asynchronous API with automatic OpenAPI interactive documentation (`/docs`).
- **PostgreSQL / pgAdmin 4 Database**: Integrated with local PostgreSQL instance (`localhost:5432`) under database `paimana_db`.
- **Automatic Schema Initialization & Seeding**:
  - Automatically creates the `paimana_db` database in PostgreSQL if it does not already exist.
  - Automatically builds tables (`users`, `projects`, `alerts`, `risks`).
  - Pre-seeds initial user accounts, demo projects, alerts, and risk assessments on startup.
- **JWT Authentication & RBAC**:
  - Secure bcrypt password hashing.
  - Role-based permissions: `Admin`, `Project Manager`, `Viewer`.
- **Predictive Analytics & Risk Assessment**:
  - Connects with `ml/src/` to calculate project cost and schedule overrun risk scores, condition warnings, and risk factors.
- **CORS Support**:
  - Ready for frontend running at `http://localhost:5173` (Vite) or `http://localhost:3000`.

---

## Default Seed User Accounts

| Email | Password | Role | Permissions |
| :--- | :--- | :--- | :--- |
| `admin@example.com` | `admin123` | **Admin** | Full access (view, create, edit, delete projects & alerts) |
| `pm@example.com` | `pm123` | **Project Manager** | View, create, edit projects & alerts |
| `viewer@example.com` | `viewer123` | **Viewer** | View dashboards, analytics, projects, alerts |

---

## Configuration (`.env`)

```env
# PostgreSQL Database (pgAdmin)
POSTGRES_USER=postgres
POSTGRES_PASSWORD=Rahul0103
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=paimana_db
DATABASE_URL=postgresql+psycopg2://postgres:Rahul0103@localhost:5432/paimana_db

# JWT Authentication
SECRET_KEY=paimana_infrastructure_monitoring_super_secret_jwt_key_2026
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# Server Settings
HOST=0.0.0.0
PORT=5000
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,*
```

---

## Running the Backend

From the `backend/` directory:

```bash
python run.py
```

Or using `uvicorn`:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 5000 --reload
```

Interactive API documentation will be available at:
- **Swagger UI**: [http://localhost:5000/docs](http://localhost:5000/docs)
- **ReDoc**: [http://localhost:5000/redoc](http://localhost:5000/redoc)

---

## API Endpoints

### 1. Authentication (`/api/auth`)
- `POST /api/auth/login`: Authenticate user and obtain JWT token.
- `POST /api/auth/register`: Register a new user account.
- `GET /api/auth/me`: Get current authenticated user profile.
- `PUT /api/auth/profile`: Update user profile details.

### 2. Projects (`/api/projects`)
- `GET /api/projects`: List projects (supports `search`, `status`, `riskLevel`, `state`, `city`, `skip`, `limit`).
- `GET /api/projects/{id}`: Get single project details.
- `POST /api/projects`: Create a new project.
- `PUT /api/projects/{id}`: Update project details.
- `DELETE /api/projects/{id}`: Delete a project.
- `POST /api/projects/{id}/evaluate-risk`: Run ML risk prediction on project snapshot.
- `POST /api/projects/import-paimana`: Ingest projects from `Data/processed_paimana_projects.csv`.

### 3. Alerts (`/api/alerts`)
- `GET /api/alerts`: List alerts (supports `read` and `type` filters).
- `GET /api/alerts/{id}`: Get single alert.
- `POST /api/alerts`: Create alert.
- `PUT /api/alerts/{id}/read`: Mark alert as read.
- `POST /api/alerts/mark-all-read`: Mark all alerts as read.
- `PUT /api/alerts/{id}`: Update alert.
- `DELETE /api/alerts/{id}`: Delete alert.

### 4. Risks (`/api/risks`)
- `GET /api/risks`: List risk assessments or summary (`?summary=true`).
- `GET /api/risks/summary`: Risk distribution summary for dashboard charts.
- `GET /api/risks/project/{projectId}`: Get risks for a specific project.
- `POST /api/risks`: Create risk assessment.
- `PUT /api/risks/{id}`: Update risk assessment.
- `DELETE /api/risks/{id}`: Delete risk assessment.
- `POST /api/risks/evaluate/{projectId}`: Evaluate project risk using ML models.

### 5. Analytics (`/api/analytics`)
- `GET /api/analytics/overview`: Overall statistics, progress distributions, and risk counts.
- `GET /api/analytics/state-progress`: State-wise progress.
- `GET /api/analytics/city-progress`: City-wise progress.

### 6. AI Intelligence (`/api/ai`)
- `POST /api/ai/ask`: Query project assistant regarding infrastructure projects.

---

## Viewing Data in pgAdmin 4

1. Open **pgAdmin 4**.
2. Connect to your local server (`PostgreSQL 18` on `localhost:5432`).
3. Expand **Databases** -> you will find `paimana_db`.
4. Expand **Schemas** -> **public** -> **Tables**:
   - `users`
   - `projects`
   - `alerts`
   - `risks`
5. Right-click any table and select **View/Edit Data** -> **All Rows** to view and manage data in real-time.
