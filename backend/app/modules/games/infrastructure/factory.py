from sqlalchemy.orm import Session

from app.modules.games.application.service import GameService
from app.modules.games.infrastructure.adapters import BookingsModuleRegistry
from app.modules.games.infrastructure.repository import SqlGameResultRepository


def build_game_service(session: Session) -> GameService:
    return GameService(results=SqlGameResultRepository(session), bookings=BookingsModuleRegistry(session))
