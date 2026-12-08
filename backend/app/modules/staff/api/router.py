from fastapi import APIRouter, status

from app.modules.staff.api.dependencies import StaffServiceDep
from app.modules.staff.api.schemas import AssignmentIn, AssignmentOut, GameMasterIn, GameMasterOut
from app.modules.staff.application.service import GameMasterData

router = APIRouter(prefix="/staff", tags=["staff"])


@router.get("/game-masters", response_model=list[GameMasterOut])
def list_game_masters(service: StaffServiceDep):
    return service.find_all()


@router.post("/game-masters", response_model=GameMasterOut, status_code=status.HTTP_201_CREATED)
def hire_game_master(payload: GameMasterIn, service: StaffServiceDep):
    return service.hire(GameMasterData(**payload.model_dump()))


@router.put("/game-masters/{game_master_id}", response_model=GameMasterOut)
def update_game_master(game_master_id: int, payload: GameMasterIn, service: StaffServiceDep):
    return service.update(game_master_id, GameMasterData(**payload.model_dump()))


@router.get("/assignments", response_model=list[AssignmentOut])
def list_assignments(service: StaffServiceDep, game_master_id: int | None = None):
    return service.list_assignments(game_master_id)


@router.post("/assignments", response_model=AssignmentOut, status_code=status.HTTP_201_CREATED)
def assign(payload: AssignmentIn, service: StaffServiceDep):
    return service.assign(payload.game_master_id, payload.slot_id)


@router.delete("/assignments/{assignment_id}", status_code=status.HTTP_204_NO_CONTENT)
def unassign(assignment_id: int, service: StaffServiceDep) -> None:
    service.unassign(assignment_id)
