from app.modules.planning.api.router import router
from app.modules.planning.infrastructure.orm import PlanningBase
from app.shared.module import Module

module = Module(name="planning", router=router, metadata=PlanningBase.metadata)
