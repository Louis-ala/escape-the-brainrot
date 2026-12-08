from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.bookings.domain.booking import Booking, BookingStatus
from app.modules.bookings.infrastructure.orm import BookingRecord


def _to_domain(r: BookingRecord) -> Booking:
    return Booking(id=r.id, slot_id=r.slot_id, room_id=r.room_id, team_name=r.team_name,
                   contact_email=r.contact_email, players_count=r.players_count,
                   total_price=r.total_price, status=BookingStatus(r.status), created_at=r.created_at)


class SqlBookingRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, booking: Booking) -> Booking:
        record = BookingRecord(
            slot_id=booking.slot_id, room_id=booking.room_id, team_name=booking.team_name,
            contact_email=booking.contact_email, players_count=booking.players_count,
            total_price=booking.total_price, status=booking.status.value, created_at=booking.created_at,
        )
        self._session.add(record)
        self._session.flush()
        return _to_domain(record)

    def get(self, booking_id: int) -> Booking | None:
        record = self._session.get(BookingRecord, booking_id)
        return _to_domain(record) if record else None

    def save(self, booking: Booking) -> Booking:
        record = self._session.get_one(BookingRecord, booking.id)
        record.status = booking.status.value
        self._session.flush()
        return _to_domain(record)

    def find_all(self, status: BookingStatus | None = None) -> list[Booking]:
        query = select(BookingRecord).order_by(BookingRecord.created_at.desc())
        if status is not None:
            query = query.where(BookingRecord.status == status.value)
        return [_to_domain(r) for r in self._session.scalars(query)]
