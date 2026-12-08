"""Entité Créneau : une session planifiée dans une salle."""
from dataclasses import dataclass
from datetime import datetime, timedelta
from enum import StrEnum

from app.shared.errors import BusinessRuleError, ConflictError

# Temps nécessaire au staff pour remettre la salle en état entre deux groupes.
RESET_TIME = timedelta(minutes=15)


class SlotStatus(StrEnum):
    OPEN = "open"
    BOOKED = "booked"
    CANCELLED = "cancelled"


@dataclass
class Slot:
    room_id: int
    starts_at: datetime
    ends_at: datetime
    status: SlotStatus = SlotStatus.OPEN
    id: int | None = None

    def __post_init__(self) -> None:
        if self.ends_at <= self.starts_at:
            raise BusinessRuleError("Un créneau doit se terminer après son début.")

    @classmethod
    def plan(cls, room_id: int, starts_at: datetime, duration_minutes: int) -> "Slot":
        if starts_at < datetime.now():
            raise BusinessRuleError("Impossible de planifier un créneau dans le passé.")
        return cls(room_id, starts_at, starts_at + timedelta(minutes=duration_minutes))

    def conflicts_with(self, other: "Slot") -> bool:
        """Deux créneaux d'une même salle doivent laisser le temps de remise en état."""
        if other.status == SlotStatus.CANCELLED or other.room_id != self.room_id:
            return False
        return self.starts_at < other.ends_at + RESET_TIME and other.starts_at < self.ends_at + RESET_TIME

    def reserve(self) -> None:
        if self.status != SlotStatus.OPEN:
            raise ConflictError("Ce créneau n'est plus disponible.")
        self.status = SlotStatus.BOOKED

    def release(self) -> None:
        if self.status == SlotStatus.BOOKED:
            self.status = SlotStatus.OPEN

    def cancel(self) -> None:
        if self.status == SlotStatus.BOOKED:
            raise ConflictError("Ce créneau est réservé : annulez d'abord la réservation.")
        self.status = SlotStatus.CANCELLED
