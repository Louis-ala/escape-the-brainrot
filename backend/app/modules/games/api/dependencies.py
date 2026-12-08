from typing import Annotated

from fastapi import Depends

from app.modules.games.application.service import GameService
from app.modules.games.infrastructure.factory import build_game_service
from app.shared.database import SessionDep


def get_game_service(session: SessionDep) -> GameService:
    return build_game_service(session)


GameServiceDep = Annotated[GameService, Depends(get_game_service)]
