from fastapi import APIRouter, Query, status

from app.modules.games.api.dependencies import GameServiceDep
from app.modules.games.api.schemas import GameResultIn, GameResultOut
from app.modules.games.application.service import ResultReport

router = APIRouter(prefix="/games", tags=["games"])


@router.post("/results", response_model=GameResultOut, status_code=status.HTTP_201_CREATED)
def record_result(payload: GameResultIn, service: GameServiceDep):
    return service.record(ResultReport(**payload.model_dump()))


@router.get("/results", response_model=list[GameResultOut])
def list_results(service: GameServiceDep, room_id: int | None = None):
    return service.history(room_id)


@router.get("/leaderboard", response_model=list[GameResultOut])
def leaderboard(service: GameServiceDep, room_id: int | None = None,
                limit: int = Query(default=10, ge=1, le=50)):
    return service.leaderboard(room_id, limit)
