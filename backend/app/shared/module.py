"""Contrat qu'un module doit remplir pour être branché sur l'application."""
from collections.abc import Callable
from dataclasses import dataclass

from fastapi import APIRouter
from sqlalchemy import MetaData

from app.shared.events import EventBus


def _no_handlers(_: EventBus) -> None:
    return None


@dataclass(frozen=True)
class Module:
    name: str
    router: APIRouter
    metadata: MetaData  # tables du module, dans son propre schéma PostgreSQL
    register_event_handlers: Callable[[EventBus], None] = _no_handlers
