"""Assemble le service Planning avec ses adapters concrets."""
from sqlalchemy.orm import Session

from app.modules.planning.application.service import PlanningService
from app.modules.planning.infrastructure.repository import SqlSlotRepository
from app.modules.planning.infrastructure.rooms_adapter import RoomsModuleCatalog
from app.shared.events import InProcessEventPublisher, event_bus


def build_planning_service(session: Session) -> PlanningService:
    return PlanningService(
        slots=SqlSlotRepository(session),
        rooms=RoomsModuleCatalog(session),
        events=InProcessEventPublisher(event_bus, session),
    )
