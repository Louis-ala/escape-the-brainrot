"""Résultat d'une partie et règles du classement."""
from dataclasses import dataclass, field
from datetime import datetime

from app.shared.errors import BusinessRuleError

# Chaque indice demandé ajoute 2 minutes au temps retenu pour le classement.
HINT_PENALTY_SECONDS = 120


@dataclass
class GameResult:
    booking_id: int
    room_id: int
    team_name: str
    escaped: bool
    duration_seconds: int
    hints_used: int
    recorded_at: datetime = field(default_factory=datetime.now)
    id: int | None = None

    def __post_init__(self) -> None:
        if self.duration_seconds <= 0:
            raise BusinessRuleError("La durée de la partie doit être positive.")
        if self.hints_used < 0:
            raise BusinessRuleError("Le nombre d'indices ne peut pas être négatif.")

    @property
    def score_seconds(self) -> int:
        """Temps retenu pour le classement : durée réelle + pénalités d'indices."""
        return self.duration_seconds + self.hints_used * HINT_PENALTY_SECONDS


def rank(results: list[GameResult], limit: int = 10) -> list[GameResult]:
    """Classement : seules les équipes sorties comptent ; le plus petit score gagne."""
    escaped = [r for r in results if r.escaped]
    return sorted(escaped, key=lambda r: (r.score_seconds, r.recorded_at))[:limit]
