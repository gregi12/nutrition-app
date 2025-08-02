from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
from app.models.user import GoalType, ActivityLevel

class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6, max_length=100)

class UserProfile(BaseModel):
    height: Optional[float] = Field(None, gt=0, description="Height in cm")
    weight: Optional[float] = Field(None, gt=0, description="Weight in kg")
    age: Optional[int] = Field(None, gt=0, le=120)
    gender: Optional[str] = Field(None, pattern="^(male|female|other)$")
    goal: Optional[GoalType] = None
    activity_level: Optional[ActivityLevel] = None

class UserUpdate(UserProfile):
    pass

class UserResponse(UserBase):
    id: int
    height: Optional[float]
    weight: Optional[float]
    age: Optional[int]
    gender: Optional[str]
    goal: Optional[GoalType]
    activity_level: Optional[ActivityLevel]
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None