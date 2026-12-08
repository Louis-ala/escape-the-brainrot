"""Point d'entrée : assemble les modules en une seule application (le monolithe).

main.py est le SEUL endroit qui connaît tous les modules. Ajouter un module
= l'ajouter à la liste MODULES ; en retirer un = le retirer de la liste.
"""
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.modules.bookings.module import module as bookings
from app.modules.games.module import module as games
from app.modules.planning.module import module as planning
from app.modules.rooms.module import module as rooms
from app.modules.staff.module import module as staff
from app.shared.config import settings
from app.shared.database import create_module_schema
from app.shared.events import event_bus
from app.shared.http import register_exception_handlers

MODULES = [rooms, planning, bookings, staff, games]


@asynccontextmanager
async def lifespan(_: FastAPI):
    for module in MODULES:
        create_module_schema(module.metadata)
    yield


app = FastAPI(
    title="Escape Game Manager",
    description="Monolithe modulaire : salles, planning, réservations, staff, parties.",
    lifespan=lifespan,
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)
register_exception_handlers(app)

for module in MODULES:
    app.include_router(module.router, prefix="/api")
    module.register_event_handlers(event_bus)


@app.get("/api/health", tags=["health"])
def health() -> dict[str, str]:
    return {"status": "ok"}
