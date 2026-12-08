"""Erreurs métier communes.

Le domaine lève ces erreurs sans rien savoir de HTTP ; c'est la couche web
(app/shared/http.py) qui les traduit en codes de statut.
"""


class DomainError(Exception):
    """Une règle métier a été violée."""

    def __init__(self, message: str) -> None:
        super().__init__(message)
        self.message = message


class NotFoundError(DomainError):
    """L'élément demandé n'existe pas."""


class ConflictError(DomainError):
    """L'opération entre en conflit avec l'état actuel (créneau déjà pris, etc.)."""


class BusinessRuleError(DomainError):
    """Les données sont valides techniquement mais refusées par une règle métier."""
