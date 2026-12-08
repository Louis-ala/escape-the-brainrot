"""Ports du module Réservations : ce qu'il attend de Planning et de Salles."""
from dataclasses import dataclass
from datetime import datetime
from decimal import Decimal
from typing import Protocol

from app.modules.bookings.domain.booking import Booking, BookingStatus


@dataclass(frozen=True)
class SlotSnapshot:
    id: int
    room_id: int
    starts_at: datetime


class SlotScheduler(Protocol):
    def get_slot(self, slot_id: int) -> SlotSnapshot: ...

    def reserve(self, slot_id: int) -> None: ...

    def release(self, slot_id: int) -> None: ...


class PricingPolicy(Protocol):
    def quote(self, room_id: int, players: int) -> Decimal: ...


class BookingRepository(Protocol):
    def add(self, booking: Booking) -> Booking: ...

    def get(self, booking_id: int) -> Booking | None: ...

    def save(self, booking: Booking) -> Booking: ...

    def find_all(self, status: BookingStatus | None = None) -> list[Booking]: ...
