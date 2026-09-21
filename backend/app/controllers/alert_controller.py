from typing import List, Optional
from fastapi import HTTPException
from sqlalchemy.orm import Session

from ..models.alert import Alert
from ..schemas.alert import AlertCreate, AlertUpdate


def get_all_alerts(
    db: Session,
    read: Optional[bool] = None,
    type: Optional[str] = None,
    skip: int = 0,
    limit: Optional[int] = None,
) -> List[Alert]:
    query = db.query(Alert)

    if read is not None:
        query = query.filter(Alert.read == read)

    if type and type.lower() != "all":
        query = query.filter(Alert.type.ilike(type))

    query = query.order_by(Alert.id.desc())

    if skip > 0:
        query = query.offset(skip)

    if limit is not None and limit > 0:
        query = query.limit(limit)

    return query.all()


def get_alert_by_id(db: Session, alert_id: int) -> Optional[Alert]:
    return db.query(Alert).filter(Alert.id == alert_id).first()


def create_alert(db: Session, alert_in: AlertCreate) -> Alert:
    alert_dict = alert_in.model_dump(by_alias=False, exclude_unset=True)
    if "projectId" in alert_dict:
        alert_dict["project_id"] = alert_dict.pop("projectId")
    if "createdAt" in alert_dict:
        alert_dict["created_at"] = alert_dict.pop("createdAt")

    new_alert = Alert(**alert_dict)
    db.add(new_alert)
    db.commit()
    db.refresh(new_alert)
    return new_alert


def mark_alert_read(db: Session, alert_id: int) -> Alert:
    alert = get_alert_by_id(db, alert_id)
    if not alert:
        raise HTTPException(status_code=404, detail=f"Alert with ID {alert_id} not found")

    alert.read = True
    db.commit()
    db.refresh(alert)
    return alert


def mark_all_alerts_read(db: Session) -> int:
    unread_alerts = db.query(Alert).filter(Alert.read == False).all()
    count = len(unread_alerts)
    for alert in unread_alerts:
        alert.read = True
    db.commit()
    return count


def update_alert(db: Session, alert_id: int, alert_in: AlertUpdate) -> Alert:
    alert = get_alert_by_id(db, alert_id)
    if not alert:
        raise HTTPException(status_code=404, detail=f"Alert with ID {alert_id} not found")

    update_data = alert_in.model_dump(by_alias=False, exclude_unset=True)
    for field, value in update_data.items():
        if hasattr(alert, field) and value is not None:
            setattr(alert, field, value)

    db.commit()
    db.refresh(alert)
    return alert


def delete_alert(db: Session, alert_id: int) -> bool:
    alert = get_alert_by_id(db, alert_id)
    if not alert:
        raise HTTPException(status_code=404, detail=f"Alert with ID {alert_id} not found")

    db.delete(alert)
    db.commit()
    return True
