# app/schemas.py
from __future__ import annotations

from pydantic import BaseModel, EmailStr


class UserBase(BaseModel):
    username: str


class UserCreate(UserBase):
    password: str
    profile: UserProfileCreate


class UserLogin(UserBase):
    password: str


class UserRead(UserBase):
    id: int
    profile: UserProfileRead | None = None

    class Config:
        from_attributes = True


class UserProfileBase(BaseModel):
    email: EmailStr
    firstname: str
    lastname: str
    age: int
    gender: str
    activitylevel: str
    primarygoal: str


class UserProfileCreate(UserProfileBase):
    pass


class UserProfileRead(UserProfileBase):
    id: int

    class Config:
        from_attributes = True
