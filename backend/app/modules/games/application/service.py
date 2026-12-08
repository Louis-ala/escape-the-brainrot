"""Cas d'usage du module Parties."""
from dataclasses import dataclass

from app.modules.games.application.ports import BookingRegistry, GameResultRepository
from app.modules.games.domain.game_result import GameResult, rank
from app.shared.errors import BusinessRuleError, ConflictError


@dataclass(frozen=True)
class ResultReport:
    booking_id: int
    escaped: bool
    duration_seconds: int
    hints_used: int


class GameService:
    def __init__(self, results: GameResultRepository, bookings: BookingRegistry) -> None:
        self._results = results
        self._bookings = bookings

    def record(self, report: ResultReport) -> GameResult:
        booking = self._bookings.get_booking(report.booking_id)
        if not booking.is_confirmed:
            raise BusinessRuleError("Seule une réservation confirmée peut recevoir un résultat.")
        if self._results.exists_for_booking(booking.id):
            raise ConflictError("Le résultat de cette partie a déjà été enregistré.")

        result = self._results.add(GameResult(
            booking_id=booking.id,
            room_id=booking.room_id,
            team_name=booking.team_name,
            escaped=report.escaped,
            duration_seconds=report.duration_seconds,
            hints_used=report.hints_used,
        ))
        self._bookings.mark_completed(booking.id)
        return result

    def history(self, room_id: int | None = None) -> list[GameResult]:
        return self._results.find_all(room_id)

    def leaderboard(self, room_id: int | None = None, limit: int = 10) -> list[GameResult]:
        return rank(self._results.find_all(room_id), limit)
