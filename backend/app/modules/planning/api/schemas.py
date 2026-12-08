from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.modules.planning.domain.slot import SlotStatus


class SlotIn(BaseModel):
    room_id: int
    starts_at: datetime


class SlotOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    room_id: int
    starts_at: datetime
    ends_at: datetime
    status: SlotStatus
