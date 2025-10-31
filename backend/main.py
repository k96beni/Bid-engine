from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="Elkreditmarknad API", version="0.1.0")

# CORS configuration for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:7860"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/healthz")
async def health_check():
    """Health check endpoint for monitoring and Docker healthcheck."""
    return {
        "status": "healthy",
        "service": "elkreditmarknad-api",
        "version": "0.1.0"
    }


@app.get("/api/v1/info")
async def get_info():
    """Basic info endpoint."""
    return {
        "name": "Elkreditmarknad",
        "description": "ChargeNode elkreditmarknad MVP",
        "version": "0.1.0"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=int(os.getenv("BACKEND_PORT", "8000")),
        log_level="info"
    )
