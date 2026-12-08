from app.modules.staff.api.router import router
from app.modules.staff.infrastructure.event_handlers import register
from app.modules.staff.infrastructure.orm import StaffBase
from app.shared.module import Module

module = Module(name="staff", router=router, metadata=StaffBase.metadata, register_event_handlers=register)
