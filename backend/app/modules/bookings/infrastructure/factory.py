from sqlalchemy.orm import Session

from app.modules.bookings.application.service import BookingService
from app.modules.bookings.infrastructure.adapters import PlanningModuleScheduler, RoomsModulePricing
from app.modules.bookings.infrastructure.repository import SqlBookingRepository


def build_booking_service(session: Session) -> BookingService:
    return BookingService(
        bookings=SqlBookingRepository(session),
        slots=PlanningModuleScheduler(session),
        pricing=RoomsModulePricing(session),
    )
