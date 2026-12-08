"""API PUBLIQUE du module Réservations (seul import autorisé pour les autres modules)."""
from dataclasses import dataclass

from sqlalchemy.orm import Session

from app.modules.bookings.domain.booking import Booking
from app.modules.bookings.infrastructure.factory import build_booking_service


@dataclass(frozen=True)
class BookingInfo:
    id: int
    room_id: int
    team_name: str
    players_count: int
    status: str  # "confirmed" | "cancelled" | "completed"


def _to_info(b: Booking) -> BookingInfo:
    return BookingInfo(id=b.id, room_id=b.room_id, team_name=b.team_name,
                       players_count=b.players_count, status=b.status.value)


class BookingsFacade:
    def __init__(self, session: Session) -> None:
        self._service = build_booking_service(session)

    def get_booking(self, booking_id: int) -> BookingInfo:
        return _to_info(self._service.get(booking_id))

    def mark_completed(self, booking_id: int) -> BookingInfo:
        return _to_info(self._service.complete(booking_id))
