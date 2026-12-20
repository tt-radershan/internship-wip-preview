"""TexTune WIP import preview API (starter).

Run from the backend/ folder:
    uvicorn app.main:app --reload --port 8000
"""

import os

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")

app = FastAPI(title="TexTune WIP import preview API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict:
    """Liveness check used by the frontend and the README smoke test."""
    return {"status": "ok"}


@app.post("/api/wip-import/preview")
async def preview_wip_import(file: UploadFile | None = File(default=None)) -> JSONResponse:
    """Preview a WIP workbook without importing it.

    Contract: see ASSIGNMENT.md ("API contract"). Accepts multipart/form-data
    with a single file field named `file`.

    TODO (candidate): parse the `WIP` worksheet, validate the rows, and return
    the preview response. Return HTTP 400 with {"message": ...} for an absent
    or unreadable file, a missing `WIP` worksheet, or a missing or duplicated
    required header.
    """
    return JSONResponse(
        status_code=501,
        content={"message": "Preview is not implemented yet."},
    )
