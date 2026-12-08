from datetime import date

from fastapi import APIRouter, status

from app.modules.planning.api.dependencies import PlanningServiceDep
from app.modules.planning.api.schemas import SlotIn, SlotOut
from app.modules.planning.domain.slot import SlotStatus

router = APIRouter(prefix="/slots", tags=["planning"])


@router.get("", response_model=list[SlotOut])
def list_slots(service: PlanningServiceDep, room_id: int | None = None,
               day: date | None = None, status: SlotStatus | None = None):
    return service.find_all(room_id=room_id, day=day, status=status)


@router.post("", response_model=SlotOut, status_code=status.HTTP_201_CREATED)
def plan_slot(payload: SlotIn, service: PlanningServiceDep):
    return service.plan(payload.room_id, payload.starts_at)


@router.get("/{slot_id}", response_model=SlotOut)
def get_slot(slot_id: int, service: PlanningServiceDep):
    return service.get(slot_id)


@router.post("/{slot_id}/cancel", response_model=SlotOut)
def cancel_slot(slot_id: int, service: PlanningServiceDep):
    return service.cancel(slot_id)
