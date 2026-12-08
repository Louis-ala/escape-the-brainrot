"""Traduction des erreurs métier en réponses HTTP (frontière web)."""
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.shared.errors import BusinessRuleError, ConflictError, DomainError, NotFoundError

_STATUS_BY_ERROR: dict[type[DomainError], int] = {
    NotFoundError: 404,
    ConflictError: 409,
    BusinessRuleError: 422,
}


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(DomainError)
    async def handle_domain_error(_: Request, error: DomainError) -> JSONResponse:
        status = _STATUS_BY_ERROR.get(type(error), 400)
        return JSONResponse(status_code=status, content={"detail": error.message})
