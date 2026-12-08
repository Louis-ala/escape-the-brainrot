from fastapi import APIRouter, status

from app.modules.bookings.api.dependencies import BookingServiceDep
from app.modules.bookings.api.schemas import BookingIn, BookingOut
from app.modules.bookings.application.service import BookingRequest
from app.modules.bookings.domain.booking import BookingStatus

router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.get("", response_model=list[BookingOut])
def list_bookings(service: BookingServiceDep, status: BookingStatus | None = None):
    return service.find_all(status)


@router.post("", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
def create_booking(payload: BookingIn, service: BookingServiceDep):
    return service.book(BookingRequest(**payload.model_dump()))


@router.get("/{booking_id}", response_model=BookingOut)
def get_booking(booking_id: int, service: BookingServiceDep):
    return service.get(booking_id)


@router.post("/{booking_id}/cancel", response_model=BookingOut)
def cancel_booking(booking_id: int, service: BookingServiceDep):
    return service.cancel(booking_id)
