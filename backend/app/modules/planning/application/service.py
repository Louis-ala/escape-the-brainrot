"""Cas d'usage du module Planning."""
from datetime import date, datetime, time, timedelta

from app.modules.planning.application.ports import RoomCatalog, SlotRepository
from app.modules.planning.domain.events import SlotCancelled
from app.modules.planning.domain.slot import RESET_TIME, Slot, SlotStatus
from app.shared.errors import BusinessRuleError, ConflictError, NotFoundError
from app.shared.events import EventPublisher


class PlanningService:
    def __init__(self, slots: SlotRepository, rooms: RoomCatalog, events: EventPublisher) -> None:
        self._slots = slots
        self._rooms = rooms
        self._events = events

    def plan(self, room_id: int, starts_at: datetime) -> Slot:
        room = self._rooms.get_room(room_id)
        if not room.is_active:
            raise BusinessRuleError("Impossible de planifier un créneau dans une salle fermée.")
        slot = Slot.plan(room_id, starts_at, room.duration_minutes)

        # Seuls les créneaux proches peuvent entrer en conflit.
        margin = timedelta(minutes=room.duration_minutes) + RESET_TIME
        neighbours = self._slots.find_all(room_id=room_id, start=starts_at - margin, end=slot.ends_at + margin)
        if any(slot.conflicts_with(other) for other in neighbours):
            raise ConflictError("Ce créneau chevauche un autre créneau de la salle.")
        return self._slots.add(slot)

    def get(self, slot_id: int) -> Slot:
        slot = self._slots.get(slot_id)
        if slot is None:
            raise NotFoundError(f"Créneau {slot_id} introuvable.")
        return slot

    def find_all(self, room_id: int | None = None, day: date | None = None,
             status: SlotStatus | None = None) -> list[Slot]:
        start = datetime.combine(day, time.min) if day else None
        end = start + timedelta(days=1) if start else None
        return self._slots.find_all(room_id=room_id, start=start, end=end, status=status)

    def cancel(self, slot_id: int) -> Slot:
        slot = self.get(slot_id)
        slot.cancel()
        saved = self._slots.save(slot)
        self._events.publish(SlotCancelled(slot_id=slot_id))
        return saved

    def reserve(self, slot_id: int) -> Slot:
        slot = self.get(slot_id)
        slot.reserve()
        return self._slots.save(slot)

    def release(self, slot_id: int) -> Slot:
        slot = self.get(slot_id)
        slot.release()
        return self._slots.save(slot)
