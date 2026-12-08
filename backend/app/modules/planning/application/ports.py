"""Ports du module Planning.

RoomCatalog décrit ce que Planning attend du monde extérieur sur les salles,
avec SES propres types (RoomSnapshot). Planning ne dépend donc pas des types
internes du module Salles : c'est l'inversion de dépendance.
"""
from dataclasses import dataclass
from datetime import datetime
from typing import Protocol

from app.modules.planning.domain.slot import Slot, SlotStatus


@dataclass(frozen=True)
class RoomSnapshot:
    id: int
    duration_minutes: int
    is_active: bool


class RoomCatalog(Protocol):
    def get_room(self, room_id: int) -> RoomSnapshot: ...


class SlotRepository(Protocol):
    def add(self, slot: Slot) -> Slot: ...

    def get(self, slot_id: int) -> Slot | None: ...

    def save(self, slot: Slot) -> Slot: ...

    def find_all(
        self,
        room_id: int | None = None,
        start: datetime | None = None,
        end: datetime | None = None,
        status: SlotStatus | None = None,
    ) -> list[Slot]: ...
