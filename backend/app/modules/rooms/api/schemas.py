"""DTO HTTP (Pydantic) : le contrat JSON exposé au front."""
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field

from app.modules.rooms.domain.room import Difficulty


class RoomIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    theme: str = Field(min_length=1, max_length=100)
    difficulty: Difficulty
    duration_minutes: int = Field(gt=0)
    min_players: int = Field(ge=1)
    max_players: int = Field(ge=1)
    price_per_player: Decimal = Field(gt=0, max_digits=8, decimal_places=2)
    is_active: bool = True


class RoomOut(RoomIn):
    model_config = ConfigDict(from_attributes=True)

    id: int
