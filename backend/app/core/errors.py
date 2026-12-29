from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError


def error_response(code: str, message: str, status_code: int, details: dict | None = None) -> JSONResponse:
    return JSONResponse(status_code=status_code, content={'error': {'code': code, 'message': message, 'details': details or {}}})


async def validation_exception_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
    return error_response('validation_error', 'Request validation failed.', 422, {'issues': exc.errors()})


async def http_exception_handler(_: Request, exc: HTTPException) -> JSONResponse:
    return error_response('request_error', str(exc.detail), exc.status_code)
