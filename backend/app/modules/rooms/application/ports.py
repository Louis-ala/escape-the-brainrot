"""Ports : ce dont la couche application a besoin, sans dire COMMENT c'est fait."""
from typing import Protocol

from app.modules.rooms.domain.room import Room


class RoomRepository(Protocol):
    def add(self, room: Room) -> Room: ...

    def get(self, room_id: int) -> Room | None: ...

    def find_all(self, only_active: bool = False) -> list[Room]: ...

    def update(self, room: Room) -> Room: ...
