"""Tables du module, dans le schéma PostgreSQL « staff »."""
from datetime import datetime

from sqlalchemy import ForeignKey, MetaData, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class StaffBase(DeclarativeBase):
    metadata = MetaData(schema="staff")


class GameMasterRecord(StaffBase):
    __tablename__ = "game_masters"

    id: Mapped[int] = mapped_column(primary_key=True)
    first_name: Mapped[str] = mapped_column(String(100))
    last_name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(255))
    is_active: Mapped[bool] = mapped_column(default=True)


class AssignmentRecord(StaffBase):
    __tablename__ = "assignments"

    id: Mapped[int] = mapped_column(primary_key=True)
    # Clé étrangère autorisée : les deux tables appartiennent au même module.
    game_master_id: Mapped[int] = mapped_column(ForeignKey("staff.game_masters.id"))
    # Pas de clé étrangère : slot_id appartient au module Planning.
    slot_id: Mapped[int] = mapped_column(unique=True)
    starts_at: Mapped[datetime]
    ends_at: Mapped[datetime]
