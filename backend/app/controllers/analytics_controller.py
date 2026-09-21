from collections import defaultdict
from sqlalchemy.orm import Session

from ..models.project import Project
from ..schemas.analytics import AnalyticsOverview, CityProgressItem, StateProgressItem


def get_analytics_overview(db: Session) -> AnalyticsOverview:
    projects = db.query(Project).all()
    total = len(projects)

    active = 0
    completed = 0
    delayed = 0
    planning = 0
    total_progress = 0.0

    risk_counts = {"Low": 0, "Medium": 0, "High": 0, "Critical": 0}

    state_map = defaultdict(lambda: {"total": 0.0, "count": 0})
    city_map = defaultdict(lambda: {"total": 0.0, "count": 0})

    for p in projects:
        status = (p.status or "Active").capitalize()
        if status == "Active":
            active += 1
        elif status == "Completed":
            completed += 1
        elif status == "Delayed":
            delayed += 1
        elif status == "Planning":
            planning += 1
        else:
            active += 1

        prog = float(p.progress or 0.0)
        total_progress += prog

        rl = (p.risk_level or "Low").capitalize()
        if rl in risk_counts:
            risk_counts[rl] += 1
        else:
            risk_counts["Medium"] += 1

        state = p.state or "Other"
        state_map[state]["total"] += prog
        state_map[state]["count"] += 1

        city = p.city or "Unknown"
        city_map[city]["total"] += prog
        city_map[city]["count"] += 1

    avg_progress = round(total_progress / total, 1) if total > 0 else 0.0

    state_progress = [
        StateProgressItem(
            state=st,
            progress=int(round(data["total"] / data["count"])) if data["count"] > 0 else 0,
            projectCount=data["count"]
        )
        for st, data in state_map.items()
    ]
    # Sort states alphabetically or by project count
    state_progress.sort(key=lambda x: x.projectCount, reverse=True)

    city_progress = [
        CityProgressItem(
            name=ct,
            progress=int(round(data["total"] / data["count"])) if data["count"] > 0 else 0,
            projectCount=data["count"]
        )
        for ct, data in city_map.items()
    ]
    city_progress.sort(key=lambda x: x.projectCount, reverse=True)

    return AnalyticsOverview(
        total_projects=total,
        active_projects=active,
        completed_projects=completed,
        delayed_projects=delayed,
        planning_projects=planning,
        average_progress=avg_progress,
        low_risk_count=risk_counts["Low"],
        medium_risk_count=risk_counts["Medium"],
        high_risk_count=risk_counts["High"],
        critical_risk_count=risk_counts["Critical"],
        high_or_critical_count=risk_counts["High"] + risk_counts["Critical"],
        state_progress=state_progress,
        city_progress=city_progress,
    )
