from app.modules.games.api.router import router
from app.modules.games.infrastructure.orm import GamesBase
from app.shared.module import Module

module = Module(name="games", router=router, metadata=GamesBase.metadata)
