# app/crud.py
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from passlib.context import CryptContext

from . import models, schemas

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


async def get_user_by_username(
    db: AsyncSession, username: str
) -> models.User | None:
    result = await db.execute(
        select(models.User)
        .options(selectinload(models.User.profile))
        .where(models.User.username == username)
    )
    return result.scalar_one_or_none()


async def get_user_by_id(
    db: AsyncSession, user_id: int
) -> models.User | None:
    result = await db.execute(
        select(models.User)
        .options(selectinload(models.User.profile))
        .where(models.User.id == user_id)
    )
    return result.scalar_one_or_none()


async def create_user(
    db: AsyncSession, user_in: schemas.UserCreate
) -> models.User:
    hashed_password = get_password_hash(user_in.password)
    user = models.User(username=user_in.username, hashed_password=hashed_password)
    user.profile = models.UserProfile(**user_in.profile.model_dump())
    db.add(user)
    await db.commit()
    await db.refresh(user, attribute_names=["profile"])
    return user


async def authenticate_user(
    db: AsyncSession, username: str, password: str
) -> models.User | None:
    user = await get_user_by_username(db, username)
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    return user
