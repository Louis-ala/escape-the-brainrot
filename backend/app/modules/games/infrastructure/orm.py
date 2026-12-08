"""Tables du module, dans le schéma PostgreSQL « games »."""
from datetime import datetime

from sqlalchemy import MetaData, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class GamesBase(DeclarativeBase):
    metadata = MetaData(schema="games")


class GameResultRecord(GamesBase):
    __tablename__ = "results"

    id: Mapped[int] = mapped_column(primary_key=True)
    booking_id: Mapped[int] = mapped_column(unique=True)
    room_id: Mapped[int] = mapped_column(index=True)
    team_name: Mapped[str] = mapped_column(String(100))  # copie : lecture du classement sans appel externe
    escaped: Mapped[bool]
    duration_seconds: Mapped[int]
    hints_used: Mapped[int]
    recorded_at: Mapped[datetime]
