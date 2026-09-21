from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..controllers import auth_controller
from ..database.database import get_db
from ..models.user import User
from ..schemas.auth import LoginRequest, TokenResponse, UserCreate, UserResponse, UserUpdate

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse)
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    user = auth_controller.authenticate_user(db, credentials.email, credentials.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = auth_controller.create_access_token(
        data={"sub": user.email, "role": user.role, "id": user.id, "name": user.name}
    )
    return TokenResponse(
        token=access_token,
        user=UserResponse.model_validate(user),
        success=True,
        message="Login successful"
    )


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    return auth_controller.create_user(db, user_in)


@router.get("/me", response_model=UserResponse)
def get_current_user_profile(current_user: User = Depends(auth_controller.get_current_active_user)):
    return current_user


@router.put("/profile", response_model=UserResponse)
def update_profile(
    update_in: UserUpdate,
    current_user: User = Depends(auth_controller.get_current_active_user),
    db: Session = Depends(get_db)
):
    return auth_controller.update_user_profile(db, current_user, update_in)
