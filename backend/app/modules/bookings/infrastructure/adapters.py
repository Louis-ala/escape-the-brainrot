"""Adapters vers les modules Planning et Salles (via leurs API publiques uniquement)."""
from decimal import Decimal

from sqlalchemy.orm import Session

from app.modules.bookings.application.ports import SlotSnapshot
from app.modules.planning.public import PlanningFacade
from app.modules.rooms.public import RoomsFacade


class PlanningModuleScheduler:
    def __init__(self, session: Session) -> None:
        self._planning = PlanningFacade(session)

    def get_slot(self, slot_id: int) -> SlotSnapshot:
        slot = self._planning.get_slot(slot_id)
        return SlotSnapshot(id=slot.id, room_id=slot.room_id, starts_at=slot.starts_at)

    def reserve(self, slot_id: int) -> None:
        self._planning.reserve_slot(slot_id)

    def release(self, slot_id: int) -> None:
        self._planning.release_slot(slot_id)


class RoomsModulePricing:
    def __init__(self, session: Session) -> None:
        self._rooms = RoomsFacade(session)

    def quote(self, room_id: int, players: int) -> Decimal:
        return self._rooms.quote(room_id, players)
