import sys
from pathlib import Path

# Add backend directory to sys.path
backend_dir = Path(__file__).resolve().parent
sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient
from app.main import app
from app.database.database import Base, SessionLocal, engine
from app.database.seed import seed_database


def run_tests():
    print("=" * 60)
    print("RUNNING PAIMANA BACKEND TESTS (PostgreSQL / pgAdmin)")
    print("=" * 60)

    # 1. Initialize Tables and Seed
    print("\n[1/7] Initializing PostgreSQL schema & seeding data...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database(db)
        print(" -> Schema & seed succeeded.")
    finally:
        db.close()

    client = TestClient(app)

    # 2. Test Root Endpoints
    print("\n[2/7] Testing Root Endpoints...")
    res = client.get("/")
    assert res.status_code == 200, f"Root failed: {res.text}"
    print(f" -> GET /: {res.json()}")

    res = client.get("/api")
    assert res.status_code == 200, f"/api failed: {res.text}"
    print(" -> GET /api succeeded.")

    # 3. Test Authentication
    print("\n[3/7] Testing Authentication (/api/auth/login)...")
    login_data = {"email": "admin@example.com", "password": "admin123"}
    res = client.post("/api/auth/login", json=login_data)
    assert res.status_code == 200, f"Login failed: {res.text}"
    auth_json = res.json()
    token = auth_json.get("token")
    assert token, "Token not returned in login response"
    assert auth_json.get("user", {}).get("role") == "Admin"
    print(f" -> Login successful! User: {auth_json['user']['name']}, Role: {auth_json['user']['role']}")

    headers = {"Authorization": f"Bearer {token}"}
    res = client.get("/api/auth/me", headers=headers)
    assert res.status_code == 200
    print(" -> GET /api/auth/me verified.")

    # 4. Test Projects CRUD
    print("\n[4/7] Testing Projects CRUD (/api/projects)...")
    res = client.get("/api/projects")
    assert res.status_code == 200
    projects = res.json()
    assert len(projects) > 0, "No projects returned"
    print(f" -> GET /api/projects returned {len(projects)} projects.")

    # Create project
    new_proj = {
        "name": "Kolkata Green Highway Expansion",
        "description": "Smart highway corridor connecting logistics hubs.",
        "state": "West Bengal",
        "city": "Kolkata",
        "latitude": 22.5726,
        "longitude": 88.3639,
        "status": "Active",
        "progress": 55.0,
        "riskLevel": "Medium",
        "startDate": "2026-04-01",
    }
    res = client.post("/api/projects", json=new_proj)
    assert res.status_code == 201, f"Create project failed: {res.text}"
    created = res.json()
    created_id = created["id"]
    print(f" -> Created project ID {created_id}: {created['name']}")

    # Update project
    res = client.put(f"/api/projects/{created_id}", json={"progress": 60.0})
    assert res.status_code == 200
    assert res.json()["progress"] == 60.0
    print(f" -> Updated project ID {created_id} progress to 60.0%.")

    # Evaluate risk on project
    res = client.post(f"/api/projects/{created_id}/evaluate-risk")
    assert res.status_code == 200
    risk_info = res.json()
    print(f" -> Evaluated Risk for project {created_id}: Level={risk_info.get('risk_level')}, Score={risk_info.get('risk_score')}")

    # 5. Test Alerts
    print("\n[5/7] Testing Alerts (/api/alerts)...")
    res = client.get("/api/alerts")
    assert res.status_code == 200
    alerts = res.json()
    assert len(alerts) > 0
    print(f" -> GET /api/alerts returned {len(alerts)} alerts.")

    first_alert_id = alerts[0]["id"]
    res = client.put(f"/api/alerts/{first_alert_id}/read")
    assert res.status_code == 200
    assert res.json()["read"] is True
    print(f" -> Alert {first_alert_id} marked as read.")

    # 6. Test Risks & Analytics
    print("\n[6/7] Testing Risks & Analytics (/api/risks, /api/analytics)...")
    res = client.get("/api/risks/summary")
    assert res.status_code == 200
    summary = res.json()
    print(f" -> Risk Summary: Total={summary['total_projects']}, Distribution={summary['distribution']}")

    res = client.get("/api/analytics/overview")
    assert res.status_code == 200
    overview = res.json()
    print(f" -> Analytics Overview: Total Projects={overview['total_projects']}, Avg Progress={overview['average_progress']}%, States Tracked={len(overview['state_progress'])}")

    # 7. Cleanup test project
    print("\n[7/7] Cleaning up test project...")
    res = client.delete(f"/api/projects/{created_id}")
    assert res.status_code == 200
    print(f" -> Successfully cleaned up test project {created_id}.")

    print("\n" + "=" * 60)
    print("ALL TESTS PASSED SUCCESSFULLY! PostgreSQL / pgAdmin integration verified!")
    print("=" * 60)


if __name__ == "__main__":
    run_tests()
