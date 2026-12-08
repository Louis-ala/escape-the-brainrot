"""Entités du staff : maître du jeu (Game Master) et affectation à un créneau."""
from dataclasses import dataclass
from datetime import datetime

from app.shared.errors import BusinessRuleError


@dataclass
class GameMaster:
    first_name: str
    last_name: str
    email: str
    is_active: bool = True
    id: int | None = None

    def __post_init__(self) -> None:
        if not self.first_name.strip() or not self.last_name.strip():
            raise BusinessRuleError("Prénom et nom sont obligatoires.")
        if "@" not in self.email:
            raise BusinessRuleError("L'e-mail est invalide.")


@dataclass
class Assignment:
    """Un maître du jeu anime un créneau.

    Les horaires sont recopiés depuis Planning au moment de l'affectation
    (snapshot) : Staff peut ainsi détecter les chevauchements sans
    interroger Planning pour chaque affectation existante.
    """

    game_master_id: int
    slot_id: int
    starts_at: datetime
    ends_at: datetime
    id: int | None = None

    def overlaps(self, other: "Assignment") -> bool:
        return self.starts_at < other.ends_at and other.starts_at < self.ends_at
