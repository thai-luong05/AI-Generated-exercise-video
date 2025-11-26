# app/main.py
import os
from datetime import datetime, timedelta

from fastapi import FastAPI, Depends, HTTPException, Response, Cookie, status
from jose import JWTError, jwt
from sqlalchemy.ext.asyncio import AsyncSession

from .database import get_db, engine
from . import models, schemas, crud

app = FastAPI(title="FastAPI + Postgres example")

SECRET_KEY = os.getenv("JWT_SECRET_KEY", "aaabsadi84910!")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
TOKEN_COOKIE_NAME = "access_token"


def create_access_token(
    data: dict, expires_delta: timedelta | None = None
) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (
        expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


async def get_current_user(
    token: str | None = Cookie(default=None, alias=TOKEN_COOKIE_NAME),
    db: AsyncSession = Depends(get_db),
) -> models.User:
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication payload",
            )
    except JWTError as exc:  # pragma: no cover - sanity check
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
        ) from exc

    try:
        user_id_int = int(user_id)
    except (TypeError, ValueError) as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication payload",
        ) from exc

    user = await crud.get_user_by_id(db, user_id_int)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists",
        )
    return user


@app.on_event("startup")
async def on_startup():
    # Simple: create tables if they don't exist (skip Alembic for now)
    async with engine.begin() as conn:
        await conn.run_sync(models.Base.metadata.create_all)


@app.post("/register", response_model=schemas.UserRead)
async def register_user(
    user_in: schemas.UserCreate,
    db: AsyncSession = Depends(get_db),
):
    existing_user = await crud.get_user_by_username(db, user_in.username)
    if existing_user:
        raise HTTPException(status_code=400, detail="Username already exists")
    return await crud.create_user(db, user_in)


@app.post("/login", response_model=schemas.UserRead)
async def login_user(
    credentials: schemas.UserLogin,
    response: Response,
    db: AsyncSession = Depends(get_db),
):
    user = await crud.authenticate_user(
        db, credentials.username, credentials.password
    )
    if not user:
        raise HTTPException(status_code=400, detail="Invalid username or password")
    token = create_access_token({"sub": str(user.id)})
    response.set_cookie(
        key=TOKEN_COOKIE_NAME,
        value=token,
        httponly=True,
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        samesite="lax",
        secure=False,
    )
    return user


@app.get("/me", response_model=schemas.UserRead)
async def read_current_user(
    current_user: models.User = Depends(get_current_user),
):
    return current_user
