from dataclasses import dataclass
from typing import Protocol

from app.modules.games.domain.game_result import GameResult


@dataclass(frozen=True)
class PlayedBooking:
    id: int
    room_id: int
    team_name: str
    is_confirmed: bool


class BookingRegistry(Protocol):
    def get_booking(self, booking_id: int) -> PlayedBooking: ...

    def mark_completed(self, booking_id: int) -> None: ...


class GameResultRepository(Protocol):
    def add(self, result: GameResult) -> GameResult: ...

    def exists_for_booking(self, booking_id: int) -> bool: ...

    def find_all(self, room_id: int | None = None) -> list[GameResult]: ...
