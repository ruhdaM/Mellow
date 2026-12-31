from pydantic import BaseModel, Field
from typing import Literal

class CheckInCreate(BaseModel):
    mood: Literal["Very Bad", "Bad", "Okay", "Good", "Very Good"]
    sleep: float = Field(ge=0, le=24)
    energy: int = Field(ge=1, le=10)
    stress: int = Field(ge=1, le=10)
    notes: str | None = Field(default=None, max_length=500)