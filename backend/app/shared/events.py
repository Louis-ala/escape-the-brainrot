"""Bus d'événements en mémoire (in-process).

Permet à un module de réagir à ce qui se passe dans un autre SANS que
l'émetteur ne connaisse le récepteur. Ex : planning publie SlotCancelled,
staff s'y abonne pour libérer le maître du jeu ; planning ignore que staff existe.

Les handlers s'exécutent dans la même transaction que l'émetteur :
si un handler échoue, toute l'opération est annulée.
Si on passait un jour aux microservices, ce bus serait remplacé
par un broker (RabbitMQ, Kafka) sans changer les modules.
"""
from collections import defaultdict
from collections.abc import Callable
from dataclasses import dataclass
from typing import Protocol

from sqlalchemy.orm import Session


@dataclass(frozen=True)
class DomainEvent:
    """Un fait métier qui s'est produit (toujours nommé au passé)."""


Handler = Callable[[DomainEvent, Session], None]


class EventBus:
    def __init__(self) -> None:
        self._handlers: dict[type[DomainEvent], list[Handler]] = defaultdict(list)

    def subscribe(self, event_type: type[DomainEvent], handler: Handler) -> None:
        self._handlers[event_type].append(handler)

    def dispatch(self, event: DomainEvent, session: Session) -> None:
        for handler in self._handlers[type(event)]:
            handler(event, session)


event_bus = EventBus()


class EventPublisher(Protocol):
    """Port utilisé par la couche application pour publier un événement."""

    def publish(self, event: DomainEvent) -> None: ...


class InProcessEventPublisher:
    """Adapter : publie sur le bus en mémoire, dans la transaction courante."""

    def __init__(self, bus: EventBus, session: Session) -> None:
        self._bus = bus
        self._session = session

    def publish(self, event: DomainEvent) -> None:
        self._bus.dispatch(event, self._session)
