"""Cas d'usage du module Réservations."""
from dataclasses import dataclass
from datetime import datetime

from app.modules.bookings.application.ports import BookingRepository, PricingPolicy, SlotScheduler
from app.modules.bookings.domain.booking import Booking, BookingStatus
from app.shared.errors import BusinessRuleError, NotFoundError


@dataclass(frozen=True)
class BookingRequest:
    slot_id: int
    team_name: str
    contact_email: str
    players_count: int


class BookingService:
    def __init__(self, bookings: BookingRepository, slots: SlotScheduler, pricing: PricingPolicy) -> None:
        self._bookings = bookings
        self._slots = slots
        self._pricing = pricing

    def book(self, request: BookingRequest) -> Booking:
        slot = self._slots.get_slot(request.slot_id)
        if slot.starts_at < datetime.now():
            raise BusinessRuleError("Ce créneau est déjà passé.")
        # Le prix vérifie aussi la capacité de la salle (règle du module Salles).
        price = self._pricing.quote(slot.room_id, request.players_count)
        # Bloque le créneau ; échoue si déjà pris. Même transaction que l'enregistrement.
        self._slots.reserve(slot.id)
        return self._bookings.add(Booking(
            slot_id=slot.id,
            room_id=slot.room_id,
            team_name=request.team_name,
            contact_email=request.contact_email,
            players_count=request.players_count,
            total_price=price,
        ))

    def get(self, booking_id: int) -> Booking:
        booking = self._bookings.get(booking_id)
        if booking is None:
            raise NotFoundError(f"Réservation {booking_id} introuvable.")
        return booking

    def find_all(self, status: BookingStatus | None = None) -> list[Booking]:
        return self._bookings.find_all(status)

    def cancel(self, booking_id: int) -> Booking:
        booking = self.get(booking_id)
        booking.cancel()
        self._slots.release(booking.slot_id)
        return self._bookings.save(booking)

    def complete(self, booking_id: int) -> Booking:
        booking = self.get(booking_id)
        booking.complete()
        return self._bookings.save(booking)
