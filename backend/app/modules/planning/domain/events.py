"""Événements publiés par le module Planning."""
from dataclasses import dataclass

from app.shared.events import DomainEvent


@dataclass(frozen=True)
class SlotCancelled(DomainEvent):
    slot_id: int
