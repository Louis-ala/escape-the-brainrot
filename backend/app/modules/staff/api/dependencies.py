from typing import Annotated

from fastapi import Depends

from app.modules.staff.application.service import StaffService
from app.modules.staff.infrastructure.factory import build_staff_service
from app.shared.database import SessionDep


def get_staff_service(session: SessionDep) -> StaffService:
    return build_staff_service(session)


StaffServiceDep = Annotated[StaffService, Depends(get_staff_service)]
