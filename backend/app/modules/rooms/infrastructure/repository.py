"""Adapter : implémente le port RoomRepository avec SQLAlchemy."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.rooms.domain.room import Difficulty, Room
from app.modules.rooms.infrastructure.orm import RoomRecord


def _to_domain(record: RoomRecord) -> Room:
    return Room(
        id=record.id,
        name=record.name,
        theme=record.theme,
        difficulty=Difficulty(record.difficulty),
        duration_minutes=record.duration_minutes,
        min_players=record.min_players,
        max_players=record.max_players,
        price_per_player=record.price_per_player,
        is_active=record.is_active,
    )


def _copy_to_record(room: Room, record: RoomRecord) -> None:
    record.name = room.name
    record.theme = room.theme
    record.difficulty = room.difficulty.value
    record.duration_minutes = room.duration_minutes
    record.min_players = room.min_players
    record.max_players = room.max_players
    record.price_per_player = room.price_per_player
    record.is_active = room.is_active


class SqlRoomRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, room: Room) -> Room:
        record = RoomRecord()
        _copy_to_record(room, record)
        self._session.add(record)
        self._session.flush()
        return _to_domain(record)

    def get(self, room_id: int) -> Room | None:
        record = self._session.get(RoomRecord, room_id)
        return _to_domain(record) if record else None

    def find_all(self, only_active: bool = False) -> list[Room]:
        query = select(RoomRecord).order_by(RoomRecord.name)
        if only_active:
            query = query.where(RoomRecord.is_active.is_(True))
        return [_to_domain(r) for r in self._session.scalars(query)]

    def update(self, room: Room) -> Room:
        record = self._session.get_one(RoomRecord, room.id)
        _copy_to_record(room, record)
        self._session.flush()
        return _to_domain(record)
