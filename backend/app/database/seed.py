import json
import logging
from sqlalchemy.orm import Session

from ..controllers.auth_controller import get_password_hash
from ..controllers.project_controller import import_paimana_projects_from_csv
from ..models.alert import Alert
from ..models.project import Project
from ..models.risk import Risk
from ..models.user import User

logger = logging.getLogger(__name__)


def sync_table_sequence(db: Session, table: str):
    try:
        from sqlalchemy import text
        db.execute(text(f"""
            SELECT setval(
                pg_get_serial_sequence('{table}', 'id'),
                COALESCE((SELECT MAX(id) FROM {table}), 0) + 1,
                false
            );
        """))
        db.commit()
    except Exception as e:
        logger.debug(f"Sequence sync skipped for {table}: {e}")


def seed_database(db: Session):
    """
    Idempotent seeding function to populate initial users, projects, alerts, and risks
    into the PostgreSQL (pgAdmin) database on application startup.
    """
    # 1. Seed Default Users
    default_users = [
        {"name": "Admin User", "email": "admin@example.com", "password": "admin123", "role": "Admin"},
        {"name": "Rahul", "email": "rahul01032005@gmail.com", "password": "Rahul0103", "role": "Admin"},
        {"name": "Project Manager", "email": "pm@example.com", "password": "pm123", "role": "Project Manager"},
        {"name": "Viewer User", "email": "viewer@example.com", "password": "viewer123", "role": "Viewer"},
    ]

    for u_data in default_users:
        existing = db.query(User).filter(User.email == u_data["email"]).first()
        if not existing:
            new_user = User(
                name=u_data["name"],
                email=u_data["email"],
                hashed_password=get_password_hash(u_data["password"]),
                role=u_data["role"],
            )
            db.add(new_user)
            logger.info(f"Seeded user: {u_data['email']} ({u_data['role']})")

    db.commit()

    # 2. Seed Initial Projects (matching frontend defaults)
    initial_projects = [
        {
            "id": 1,
            "name": "Bengaluru Metro Expansion",
            "description": "Expansion of metro connectivity across Bengaluru to improve urban transportation.",
            "agency": "Bangalore Metro Rail Corporation",
            "state": "Karnataka",
            "city": "Bengaluru",
            "latitude": 12.9716,
            "longitude": 77.5946,
            "status": "Active",
            "progress": 65.0,
            "risk_level": "Medium",
            "start_date": "2026-01-15",
            "original_cost": 12500.0,
            "revised_cost": 13200.0,
            "cumulative_expenditure": 8100.0,
        },
        {
            "id": 2,
            "name": "Mumbai Smart City Project",
            "description": "Smart infrastructure and digital city development for improved urban services.",
            "agency": "Brihanmumbai Municipal Corporation",
            "state": "Maharashtra",
            "city": "Mumbai",
            "latitude": 19.0760,
            "longitude": 72.8777,
            "status": "Active",
            "progress": 45.0,
            "risk_level": "High",
            "start_date": "2026-02-10",
            "original_cost": 4200.0,
            "revised_cost": 5100.0,
            "cumulative_expenditure": 3200.0,
        },
        {
            "id": 3,
            "name": "Chennai Infrastructure Project",
            "description": "Development of modern urban infrastructure and public facilities.",
            "agency": "Chennai Metropolitan Development Authority",
            "state": "Tamil Nadu",
            "city": "Chennai",
            "latitude": 13.0827,
            "longitude": 80.2707,
            "status": "Completed",
            "progress": 100.0,
            "risk_level": "Low",
            "start_date": "2025-08-20",
            "original_cost": 1850.0,
            "revised_cost": 1850.0,
            "cumulative_expenditure": 1850.0,
        },
        {
            "id": 4,
            "name": "Delhi Transport Development",
            "description": "Improving transportation infrastructure and connectivity in Delhi.",
            "agency": "Delhi Transport Infrastructure Development Corporation",
            "state": "Delhi",
            "city": "New Delhi",
            "latitude": 28.6139,
            "longitude": 77.2090,
            "status": "Delayed",
            "progress": 30.0,
            "risk_level": "Critical",
            "start_date": "2026-03-05",
            "original_cost": 3100.0,
            "revised_cost": 4350.0,
            "cumulative_expenditure": 2800.0,
        },
    ]

    for p_data in initial_projects:
        existing = db.query(Project).filter(Project.id == p_data["id"]).first()
        if not existing:
            proj = Project(**p_data)
            db.add(proj)

    db.commit()
    sync_table_sequence(db, "projects")

    # Ingest a sample of real PAIMANA projects from CSV if available
    try:
        if db.query(Project).count() <= 4:
            import_paimana_projects_from_csv(db, max_records=25)
            sync_table_sequence(db, "projects")
    except Exception as e:
        logger.warning(f"Could not load additional PAIMANA projects: {e}")

    # 3. Seed Initial Alerts
    initial_alerts = [
        {
            "id": 1,
            "type": "warning",
            "title": "Project Deadline Approaching",
            "message": "Mumbai Smart City Project has an upcoming deadline.",
            "read": False,
            "created_at": "2026-09-08T08:30:00",
            "project_id": 2,
        },
        {
            "id": 2,
            "type": "error",
            "title": "Critical Project Risk",
            "message": "Delhi Transport Development has been marked as critical risk.",
            "read": False,
            "created_at": "2026-09-07T07:45:00",
            "project_id": 4,
        },
        {
            "id": 3,
            "type": "success",
            "title": "Project Completed",
            "message": "Chennai Infrastructure Project has been successfully completed.",
            "read": True,
            "created_at": "2026-09-07T15:30:00",
            "project_id": 3,
        },
        {
            "id": 4,
            "type": "info",
            "title": "Project Progress Updated",
            "message": "Bengaluru Metro Expansion progress has been updated to 65%.",
            "read": True,
            "created_at": "2026-09-07T11:00:00",
            "project_id": 1,
        },
    ]

    for a_data in initial_alerts:
        existing = db.query(Alert).filter(Alert.id == a_data["id"]).first()
        if not existing:
            alert = Alert(**a_data)
            db.add(alert)

    db.commit()

    # 4. Seed Initial Risks
    initial_risks = [
        {
            "project_id": 4,
            "risk_level": "Critical",
            "risk_score": 85.0,
            "cost_risk": 0.82,
            "time_risk": 0.88,
            "warnings": json.dumps(["High probability of schedule overrun.", "High probability of cost overrun."]),
            "factors": json.dumps(["High expenditure relative to physical progress.", "Recent physical progress is slow."]),
        },
        {
            "project_id": 2,
            "risk_level": "High",
            "risk_score": 62.5,
            "cost_risk": 0.65,
            "time_risk": 0.60,
            "warnings": json.dumps(["Approaching target completion date."]),
            "factors": json.dumps(["Target completion date is approaching."]),
        },
        {
            "project_id": 1,
            "risk_level": "Medium",
            "risk_score": 35.0,
            "cost_risk": 0.35,
            "time_risk": 0.35,
            "warnings": json.dumps([]),
            "factors": json.dumps([]),
        },
        {
            "project_id": 3,
            "risk_level": "Low",
            "risk_score": 10.0,
            "cost_risk": 0.10,
            "time_risk": 0.10,
            "warnings": json.dumps([]),
            "factors": json.dumps([]),
        },
    ]

    for r_data in initial_risks:
        existing = db.query(Risk).filter(Risk.project_id == r_data["project_id"]).first()
        if not existing:
            risk = Risk(**r_data)
            db.add(risk)

    db.commit()

    # Sync PostgreSQL sequences so auto-increment does not conflict with seeded IDs
    try:
        from sqlalchemy import text
        for table in ["projects", "users", "alerts", "risks"]:
            db.execute(text(f"""
                SELECT setval(
                    pg_get_serial_sequence('{table}', 'id'),
                    COALESCE((SELECT MAX(id) FROM {table}), 0) + 1,
                    false
                );
            """))
        db.commit()
    except Exception as seq_err:
        logger.debug(f"Sequence sync skipped or non-postgres: {seq_err}")

    logger.info("Database seeding successfully completed!")
