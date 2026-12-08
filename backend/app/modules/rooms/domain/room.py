"""Entité Salle : une salle d'escape game et ses règles métier.

Couche domaine : Python pur, aucune dépendance à FastAPI ni à SQLAlchemy.
"""
from dataclasses import dataclass
from decimal import Decimal
from enum import StrEnum

from app.shared.errors import BusinessRuleError


class Difficulty(StrEnum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"
    EXPERT = "expert"


MIN_DURATION_MINUTES = 30
MAX_DURATION_MINUTES = 180


@dataclass
class Room:
    name: str
    theme: str
    difficulty: Difficulty
    duration_minutes: int
    min_players: int
    max_players: int
    price_per_player: Decimal
    is_active: bool = True
    id: int | None = None

    def __post_init__(self) -> None:
        if not self.name.strip():
            raise BusinessRuleError("Une salle doit avoir un nom.")
        if self.min_players < 1:
            raise BusinessRuleError("Une salle accueille au moins 1 joueur.")
        if self.max_players < self.min_players:
            raise BusinessRuleError("Le maximum de joueurs doit être supérieur ou égal au minimum.")
        if not MIN_DURATION_MINUTES <= self.duration_minutes <= MAX_DURATION_MINUTES:
            raise BusinessRuleError(
                f"La durée d'une partie doit être comprise entre {MIN_DURATION_MINUTES} "
                f"et {MAX_DURATION_MINUTES} minutes."
            )
        if self.price_per_player <= 0:
            raise BusinessRuleError("Le prix par joueur doit être positif.")

    def accepts(self, players: int) -> bool:
        return self.min_players <= players <= self.max_players

    def price_for(self, players: int) -> Decimal:
        """Règle de tarification : la salle est la seule à connaître son prix."""
        if not self.is_active:
            raise BusinessRuleError(f"La salle « {self.name} » est fermée.")
        if not self.accepts(players):
            raise BusinessRuleError(
                f"La salle « {self.name} » accueille de {self.min_players} "
                f"à {self.max_players} joueurs."
            )
        return self.price_per_player * players
