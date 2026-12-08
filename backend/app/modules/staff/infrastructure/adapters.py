"""Adapter vers le module Planning (via son API publique uniquement)."""
from sqlalchemy.orm import Session

from app.modules.planning.public import PlanningFacade
from app.modules.staff.application.ports import SlotSchedule


class PlanningModuleDirectory:
    def __init__(self, session: Session) -> None:
        self._planning = PlanningFacade(session)

    def get_slot(self, slot_id: int) -> SlotSchedule:
        slot = self._planning.get_slot(slot_id)
        return SlotSchedule(id=slot.id, starts_at=slot.starts_at, ends_at=slot.ends_at,
                            is_cancelled=slot.status == "cancelled")
