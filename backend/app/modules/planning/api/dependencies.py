from typing import Annotated

from fastapi import Depends

from app.modules.planning.application.service import PlanningService
from app.modules.planning.infrastructure.factory import build_planning_service
from app.shared.database import SessionDep


def get_planning_service(session: SessionDep) -> PlanningService:
    return build_planning_service(session)


PlanningServiceDep = Annotated[PlanningService, Depends(get_planning_service)]
