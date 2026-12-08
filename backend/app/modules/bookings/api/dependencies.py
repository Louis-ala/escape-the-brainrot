from typing import Annotated

from fastapi import Depends

from app.modules.bookings.application.service import BookingService
from app.modules.bookings.infrastructure.factory import build_booking_service
from app.shared.database import SessionDep


def get_booking_service(session: SessionDep) -> BookingService:
    return build_booking_service(session)


BookingServiceDep = Annotated[BookingService, Depends(get_booking_service)]
