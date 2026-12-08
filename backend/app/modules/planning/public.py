"""API PUBLIQUE du module Planning (seul import autorisé pour les autres modules)."""
from dataclasses import dataclass
from datetime import datetime

from sqlalchemy.orm import Session

from app.modules.planning.domain.events import SlotCancelled
from app.modules.planning.domain.slot import Slot
from app.modules.planning.infrastructure.factory import build_planning_service

__all__ = ["PlanningFacade", "SlotCancelled", "SlotInfo"]


@dataclass(frozen=True)
class SlotInfo:
    id: int
    room_id: int
    starts_at: datetime
    ends_at: datetime
    status: str  # "open" | "booked" | "cancelled"


def _to_info(slot: Slot) -> SlotInfo:
    return SlotInfo(id=slot.id, room_id=slot.room_id, starts_at=slot.starts_at,
                    ends_at=slot.ends_at, status=slot.status.value)


class PlanningFacade:
    def __init__(self, session: Session) -> None:
        self._service = build_planning_service(session)

    def get_slot(self, slot_id: int) -> SlotInfo:
        return _to_info(self._service.get(slot_id))

    def reserve_slot(self, slot_id: int) -> SlotInfo:
        return _to_info(self._service.reserve(slot_id))

    def release_slot(self, slot_id: int) -> SlotInfo:
        return _to_info(self._service.release(slot_id))
