from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class GameMasterIn(BaseModel):
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)
    email: str = Field(min_length=3, max_length=255)
    is_active: bool = True


class GameMasterOut(GameMasterIn):
    model_config = ConfigDict(from_attributes=True)

    id: int


class AssignmentIn(BaseModel):
    game_master_id: int
    slot_id: int


class AssignmentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    game_master_id: int
    slot_id: int
    starts_at: datetime
    ends_at: datetime
