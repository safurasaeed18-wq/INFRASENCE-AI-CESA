from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.router import api_router
from app.core.config import get_settings
from app.core.errors import http_exception_handler, validation_exception_handler


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title='INFRASENCE AI API', version='0.1.0', description='Backend foundation. External data sources are unavailable until configured and verified.')
    app.add_middleware(CORSMiddleware, allow_origins=settings.backend_cors_origins, allow_credentials=True, allow_methods=['GET', 'POST'], allow_headers=['*'])
    app.add_exception_handler(RequestValidationError, validation_exception_handler)
    app.add_exception_handler(HTTPException, http_exception_handler)
    app.include_router(api_router)
    return app


app = create_app()
