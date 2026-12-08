from app.modules.rooms.api.router import router
from app.modules.rooms.infrastructure.orm import RoomsBase
from app.shared.module import Module

module = Module(name="rooms", router=router, metadata=RoomsBase.metadata)
