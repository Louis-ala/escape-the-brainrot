"""Adapter vers le module Salles (couche anti-corruption).

Seul fichier de Planning qui importe un autre module, et uniquement
via son API publique (rooms.public). Il traduit RoomInfo -> RoomSnapshot.
"""
from sqlalchemy.orm import Session

from app.modules.planning.application.ports import RoomSnapshot
from app.modules.rooms.public import RoomsFacade


class RoomsModuleCatalog:
    def __init__(self, session: Session) -> None:
        self._rooms = RoomsFacade(session)

    def get_room(self, room_id: int) -> RoomSnapshot:
        room = self._rooms.get_room(room_id)
        return RoomSnapshot(id=room.id, duration_minutes=room.duration_minutes, is_active=room.is_active)
