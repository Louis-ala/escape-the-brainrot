"""Tables du module, toutes dans le schéma PostgreSQL « rooms »."""
from decimal import Decimal

from sqlalchemy import MetaData, Numeric, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class RoomsBase(DeclarativeBase):
    metadata = MetaData(schema="rooms")


class RoomRecord(RoomsBase):
    __tablename__ = "rooms"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    theme: Mapped[str] = mapped_column(String(100))
    difficulty: Mapped[str] = mapped_column(String(20))
    duration_minutes: Mapped[int]
    min_players: Mapped[int]
    max_players: Mapped[int]
    price_per_player: Mapped[Decimal] = mapped_column(Numeric(8, 2))
    is_active: Mapped[bool] = mapped_column(default=True)
