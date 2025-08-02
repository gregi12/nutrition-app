from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from app.routers import auth

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 MyTrackAI Backend Starting...")
    yield
    # Shutdown
    print("👋 MyTrackAI Backend Shutting down...")

app = FastAPI(
    title="MyTrackAI API",
    description="AI-powered nutrition tracking app backend",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8082",
        "http://172.20.10.3:8082", 
        "exp://172.20.10.3:8082",
        "*"  # Allow all for development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/auth", tags=["authentication"])

@app.get("/")
async def root():
    return {"message": "MyTrackAI API is running! 🍎"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "MyTrackAI Backend"}