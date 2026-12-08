from sqlalchemy.orm import Session

from app.modules.rooms.application.service import RoomService
from app.modules.rooms.infrastructure.repository import SqlRoomRepository


def build_room_service(session: Session) -> RoomService:
    return RoomService(SqlRoomRepository(session))
