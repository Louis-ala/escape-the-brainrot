"""Câblage (composition root du module) : on assemble service + adapters ici."""
from typing import Annotated

from fastapi import Depends

from app.modules.rooms.application.service import RoomService
from app.modules.rooms.infrastructure.factory import build_room_service
from app.shared.database import SessionDep


def get_room_service(session: SessionDep) -> RoomService:
    return build_room_service(session)


RoomServiceDep = Annotated[RoomService, Depends(get_room_service)]
