"""Abonnements du module Staff aux événements des autres modules."""
from sqlalchemy.orm import Session

from app.modules.planning.public import SlotCancelled
from app.modules.staff.infrastructure.factory import build_staff_service
from app.shared.events import EventBus


def _on_slot_cancelled(event: SlotCancelled, session: Session) -> None:
    build_staff_service(session).on_slot_cancelled(event.slot_id)


def register(bus: EventBus) -> None:
    bus.subscribe(SlotCancelled, _on_slot_cancelled)
