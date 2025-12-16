import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from api.routers.auth_route import router as auth_router
from api.routers.snippets_route import router as snippets_router
import uvicorn

from data.db import init_db

# --- Logging Configuration ---
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    handlers=[
        logging.FileHandler("app.log"),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# --- Lifespan (Startup/Shutdown) ---
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting up...")
    # Initialisation (DB, cache, etc.)
    await init_db()
    yield
    logger.info("Shutting down...")
    # Nettoyage (fermeture connexions, etc.)

# --- FastAPI App ---
app = FastAPI(
    title="Snippet Manager API",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url=None,
    openapi_url="/openapi.json"
)

# --- Middleware ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Routes ---
app.include_router(auth_router)
app.include_router(snippets_router)

# --- Health Check ---
@app.get("/health", include_in_schema=False)
async def health_check():
    return {"status": "healthy"}

# --- Root Endpoint ---
@app.get("/")
async def root():
    return {"message": "API is running (use /auth/login to authenticate)"}

# --- Error Handler ---
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"message": "Internal server error"},
    )

# --- Uvicorn Entry Point ---
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=True,
    )
