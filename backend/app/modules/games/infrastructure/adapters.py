"""Adapter vers le module Réservations (via son API publique uniquement)."""
from sqlalchemy.orm import Session

from app.modules.bookings.public import BookingsFacade
from app.modules.games.application.ports import PlayedBooking


class BookingsModuleRegistry:
    def __init__(self, session: Session) -> None:
        self._bookings = BookingsFacade(session)

    def get_booking(self, booking_id: int) -> PlayedBooking:
        b = self._bookings.get_booking(booking_id)
        return PlayedBooking(id=b.id, room_id=b.room_id, team_name=b.team_name,
                             is_confirmed=b.status == "confirmed")

    def mark_completed(self, booking_id: int) -> None:
        self._bookings.mark_completed(booking_id)
