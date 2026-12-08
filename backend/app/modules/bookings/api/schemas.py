from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field

from app.modules.bookings.domain.booking import BookingStatus


class BookingIn(BaseModel):
    slot_id: int
    team_name: str = Field(min_length=1, max_length=100)
    contact_email: str = Field(min_length=3, max_length=255)
    players_count: int = Field(ge=1)


class BookingOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slot_id: int
    room_id: int
    team_name: str
    contact_email: str
    players_count: int
    total_price: Decimal
    status: BookingStatus
    created_at: datetime
