"""Tables du module, dans le schéma PostgreSQL « planning ».

room_id n'est PAS une clé étrangère vers rooms.rooms : les modules ne se
lient jamais au niveau base de données. La cohérence est assurée par
le code (RoomCatalog vérifie que la salle existe).
"""
from datetime import datetime

from sqlalchemy import MetaData, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class PlanningBase(DeclarativeBase):
    metadata = MetaData(schema="planning")


class SlotRecord(PlanningBase):
    __tablename__ = "slots"

    id: Mapped[int] = mapped_column(primary_key=True)
    room_id: Mapped[int] = mapped_column(index=True)
    starts_at: Mapped[datetime] = mapped_column(index=True)
    ends_at: Mapped[datetime]
    status: Mapped[str] = mapped_column(String(20))
