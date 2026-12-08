"""Endpoints HTTP du module Salles. Aucune logique métier ici : on délègue au service."""
from fastapi import APIRouter, status

from app.modules.rooms.api.dependencies import RoomServiceDep
from app.modules.rooms.api.schemas import RoomIn, RoomOut
from app.modules.rooms.application.service import RoomData

router = APIRouter(prefix="/rooms", tags=["rooms"])


@router.get("", response_model=list[RoomOut])
def list_rooms(service: RoomServiceDep, only_active: bool = False):
    return service.find_all(only_active)


@router.post("", response_model=RoomOut, status_code=status.HTTP_201_CREATED)
def create_room(payload: RoomIn, service: RoomServiceDep):
    return service.create(RoomData(**payload.model_dump()))


@router.get("/{room_id}", response_model=RoomOut)
def get_room(room_id: int, service: RoomServiceDep):
    return service.get(room_id)


@router.put("/{room_id}", response_model=RoomOut)
def update_room(room_id: int, payload: RoomIn, service: RoomServiceDep):
    return service.update(room_id, RoomData(**payload.model_dump()))
