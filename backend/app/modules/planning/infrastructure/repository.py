from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.planning.domain.slot import Slot, SlotStatus
from app.modules.planning.infrastructure.orm import SlotRecord


def _to_domain(r: SlotRecord) -> Slot:
    return Slot(id=r.id, room_id=r.room_id, starts_at=r.starts_at, ends_at=r.ends_at,
                status=SlotStatus(r.status))


class SqlSlotRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, slot: Slot) -> Slot:
        record = SlotRecord(room_id=slot.room_id, starts_at=slot.starts_at,
                            ends_at=slot.ends_at, status=slot.status.value)
        self._session.add(record)
        self._session.flush()
        return _to_domain(record)

    def get(self, slot_id: int) -> Slot | None:
        record = self._session.get(SlotRecord, slot_id)
        return _to_domain(record) if record else None

    def save(self, slot: Slot) -> Slot:
        record = self._session.get_one(SlotRecord, slot.id)
        record.status = slot.status.value
        self._session.flush()
        return _to_domain(record)

    def find_all(self, room_id: int | None = None, start: datetime | None = None,
             end: datetime | None = None, status: SlotStatus | None = None) -> list[Slot]:
        query = select(SlotRecord).order_by(SlotRecord.starts_at)
        if room_id is not None:
            query = query.where(SlotRecord.room_id == room_id)
        if start is not None:
            query = query.where(SlotRecord.starts_at >= start)
        if end is not None:
            query = query.where(SlotRecord.starts_at < end)
        if status is not None:
            query = query.where(SlotRecord.status == status.value)
        return [_to_domain(r) for r in self._session.scalars(query)]
