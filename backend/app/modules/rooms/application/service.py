"""Cas d'usage du module Salles."""
from dataclasses import dataclass
from decimal import Decimal

from app.modules.rooms.application.ports import RoomRepository
from app.modules.rooms.domain.room import Difficulty, Room
from app.shared.errors import NotFoundError


@dataclass(frozen=True)
class RoomData:
    name: str
    theme: str
    difficulty: Difficulty
    duration_minutes: int
    min_players: int
    max_players: int
    price_per_player: Decimal
    is_active: bool = True


class RoomService:
    def __init__(self, repository: RoomRepository) -> None:
        self._rooms = repository

    def create(self, data: RoomData) -> Room:
        return self._rooms.add(Room(**data.__dict__))

    def get(self, room_id: int) -> Room:
        room = self._rooms.get(room_id)
        if room is None:
            raise NotFoundError(f"Salle {room_id} introuvable.")
        return room

    def find_all(self, only_active: bool = False) -> list[Room]:
        return self._rooms.find_all(only_active)

    def update(self, room_id: int, data: RoomData) -> Room:
        self.get(room_id)
        # Reconstruire l'entité revalide toutes ses règles métier.
        return self._rooms.update(Room(**data.__dict__, id=room_id))
