from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from ..controllers import alert_controller
from ..database.database import get_db
from ..schemas.alert import AlertCreate, AlertResponse, AlertUpdate

router = APIRouter(prefix="/alerts", tags=["Alerts"])


@router.get("", response_model=List[AlertResponse])
def list_alerts(
    read: Optional[bool] = Query(None, description="Filter by read status (true or false)"),
    type: Optional[str] = Query(None, description="Filter by alert type (warning, error, success, info)"),
    skip: int = Query(0, ge=0),
    limit: Optional[int] = Query(None, ge=1),
    db: Session = Depends(get_db),
):
    alerts = alert_controller.get_all_alerts(db, read=read, type=type, skip=skip, limit=limit)
    return [AlertResponse.model_validate(a) for a in alerts]


@router.get("/{alert_id}", response_model=AlertResponse)
def get_single_alert(alert_id: int, db: Session = Depends(get_db)):
    alert = alert_controller.get_alert_by_id(db, alert_id)
    if not alert:
        raise HTTPException(status_code=404, detail=f"Alert with ID {alert_id} not found")
    return AlertResponse.model_validate(alert)


@router.post("", response_model=AlertResponse, status_code=status.HTTP_201_CREATED)
def create_new_alert(alert_in: AlertCreate, db: Session = Depends(get_db)):
    new_alert = alert_controller.create_alert(db, alert_in)
    return AlertResponse.model_validate(new_alert)


@router.put("/{alert_id}/read", response_model=AlertResponse)
def mark_as_read(alert_id: int, db: Session = Depends(get_db)):
    updated = alert_controller.mark_alert_read(db, alert_id)
    return AlertResponse.model_validate(updated)


@router.post("/mark-all-read")
def mark_all_as_read(db: Session = Depends(get_db)):
    count = alert_controller.mark_all_alerts_read(db)
    return {"message": f"Marked {count} alerts as read", "count": count, "success": True}


@router.put("/{alert_id}", response_model=AlertResponse)
def update_alert_endpoint(alert_id: int, alert_in: AlertUpdate, db: Session = Depends(get_db)):
    updated = alert_controller.update_alert(db, alert_id, alert_in)
    return AlertResponse.model_validate(updated)


@router.delete("/{alert_id}")
def delete_single_alert(alert_id: int, db: Session = Depends(get_db)):
    alert_controller.delete_alert(db, alert_id)
    return {"message": f"Alert {alert_id} successfully deleted", "success": True}
