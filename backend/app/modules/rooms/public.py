"""API PUBLIQUE du module Salles.

C'est le SEUL fichier que les autres modules ont le droit d'importer.
Tout le reste (domain, application, infrastructure, api) est privé au module.
On expose des DTO simples (RoomInfo) et jamais l'entité Room elle-même.
"""
from dataclasses import dataclass
from decimal import Decimal

from sqlalchemy.orm import Session

from app.modules.rooms.infrastructure.factory import build_room_service


@dataclass(frozen=True)
class RoomInfo:
    id: int
    name: str
    duration_minutes: int
    min_players: int
    max_players: int
    is_active: bool


class RoomsFacade:
    def __init__(self, session: Session) -> None:
        self._service = build_room_service(session)

    def get_room(self, room_id: int) -> RoomInfo:
        room = self._service.get(room_id)
        return RoomInfo(
            id=room_id,
            name=room.name,
            duration_minutes=room.duration_minutes,
            min_players=room.min_players,
            max_players=room.max_players,
            is_active=room.is_active,
        )

    def quote(self, room_id: int, players: int) -> Decimal:
        """Prix total d'une partie pour un nombre de joueurs donné."""
        return self._service.get(room_id).price_for(players)
