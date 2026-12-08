"""Entité Réservation : une équipe qui réserve un créneau."""
from dataclasses import dataclass, field
from datetime import datetime
from decimal import Decimal
from enum import StrEnum

from app.shared.errors import BusinessRuleError, ConflictError


class BookingStatus(StrEnum):
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"  # la partie a été jouée


@dataclass
class Booking:
    slot_id: int
    room_id: int
    team_name: str
    contact_email: str
    players_count: int
    total_price: Decimal
    status: BookingStatus = BookingStatus.CONFIRMED
    created_at: datetime = field(default_factory=datetime.now)
    id: int | None = None

    def __post_init__(self) -> None:
        if not self.team_name.strip():
            raise BusinessRuleError("Le nom d'équipe est obligatoire.")
        if "@" not in self.contact_email:
            raise BusinessRuleError("L'e-mail de contact est invalide.")
        if self.players_count < 1:
            raise BusinessRuleError("Une réservation compte au moins 1 joueur.")

    def cancel(self) -> None:
        if self.status != BookingStatus.CONFIRMED:
            raise ConflictError("Seule une réservation confirmée peut être annulée.")
        self.status = BookingStatus.CANCELLED

    def complete(self) -> None:
        if self.status != BookingStatus.CONFIRMED:
            raise ConflictError("Seule une réservation confirmée peut être jouée.")
        self.status = BookingStatus.COMPLETED
