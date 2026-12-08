from app.modules.bookings.api.router import router
from app.modules.bookings.infrastructure.orm import BookingsBase
from app.shared.module import Module

module = Module(name="bookings", router=router, metadata=BookingsBase.metadata)
