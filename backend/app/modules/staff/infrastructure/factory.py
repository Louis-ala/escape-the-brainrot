from sqlalchemy.orm import Session

from app.modules.staff.application.service import StaffService
from app.modules.staff.infrastructure.adapters import PlanningModuleDirectory
from app.modules.staff.infrastructure.repository import SqlAssignmentRepository, SqlGameMasterRepository


def build_staff_service(session: Session) -> StaffService:
    return StaffService(
        game_masters=SqlGameMasterRepository(session),
        assignments=SqlAssignmentRepository(session),
        slots=PlanningModuleDirectory(session),
    )
