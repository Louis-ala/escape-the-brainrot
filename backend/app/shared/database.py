"""Accès technique à PostgreSQL, partagé par tous les modules.

Chaque module possède SON schéma PostgreSQL (rooms, planning, bookings, staff, games)
et ses propres tables. Le moteur et la session sont mutualisés : c'est un monolithe,
une requête HTTP = une transaction (Unit of Work).
"""
from collections.abc import Iterator
from typing import Annotated

from fastapi import Depends
from sqlalchemy import MetaData, create_engine, text
from sqlalchemy.orm import Session, sessionmaker

from app.shared.config import settings

engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionFactory = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


def get_session() -> Iterator[Session]:
    """Ouvre une transaction pour la durée du traitement de la requête.

    Commit si tout s'est bien passé, rollback sinon : une réservation qui
    bloque un créneau (module planning) et s'enregistre (module bookings)
    réussit ou échoue d'un seul bloc.
    """
    session = SessionFactory()
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()


# scope="function" : le commit a lieu AVANT l'envoi de la réponse,
# un échec de commit renvoie donc bien une erreur au client.
SessionDep = Annotated[Session, Depends(get_session, scope="function")]


def create_module_schema(metadata: MetaData) -> None:
    """Crée le schéma PostgreSQL d'un module puis ses tables (idempotent)."""
    with engine.begin() as connection:
        connection.execute(text(f'CREATE SCHEMA IF NOT EXISTS "{metadata.schema}"'))
        metadata.create_all(connection)
