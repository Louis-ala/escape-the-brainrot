from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class GameResultIn(BaseModel):
    booking_id: int
    escaped: bool
    duration_seconds: int = Field(gt=0)
    hints_used: int = Field(ge=0)


class GameResultOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    booking_id: int
    room_id: int
    team_name: str
    escaped: bool
    duration_seconds: int
    hints_used: int
    score_seconds: int
    recorded_at: datetime
