from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api.v1 import test

app = FastAPI(
    title="LGUForms+ Auto-Fill API",
    version="1.0.0",
    description="AI-powered barangay form auto-fill using Qwen VL"
)

# CORS (dev-friendly)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Single router for auto-fill functionality
app.include_router(test.router, prefix="/api", tags=["autofill"])


@app.get("/")
def root():
    return {
        "service": "SmartBarangay Auto-Fill API",
        "version": "1.0.0",
        "description": "Upload PDF forms and documents to auto-fill using AI"
    }
