from dataclasses import dataclass
from datetime import datetime
from typing import Protocol

from app.modules.staff.domain.game_master import Assignment, GameMaster


@dataclass(frozen=True)
class SlotSchedule:
    id: int
    starts_at: datetime
    ends_at: datetime
    is_cancelled: bool


class SlotDirectory(Protocol):
    def get_slot(self, slot_id: int) -> SlotSchedule: ...


class GameMasterRepository(Protocol):
    def add(self, game_master: GameMaster) -> GameMaster: ...

    def get(self, game_master_id: int) -> GameMaster | None: ...

    def find_all(self) -> list[GameMaster]: ...

    def update(self, game_master: GameMaster) -> GameMaster: ...


class AssignmentRepository(Protocol):
    def add(self, assignment: Assignment) -> Assignment: ...

    def get(self, assignment_id: int) -> Assignment | None: ...

    def find_all(self, game_master_id: int | None = None) -> list[Assignment]: ...

    def find_by_slot(self, slot_id: int) -> Assignment | None: ...

    def delete(self, assignment_id: int) -> None: ...
