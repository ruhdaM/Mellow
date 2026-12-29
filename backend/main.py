from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Mellow API",
    description="Backend API for Mellow, an AI-powered personal wellness intelligence platform.",
    version="1.0.0"
)

origins = ["http://localhost:5173", 
           "http://127.0.0.1:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Mellow",
        "version": app.version
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

