from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# When running with uvicorn from the app directory, import directly
# When running as a module, use relative import
try:
    from .routers import chat  # When running as a module (uvicorn main:app from parent)
except ImportError:
    try:
        from routers import chat  # When running from app directory (uvicorn main:app from app/)
    except ImportError:
        from .routers import chat  # Fallback

app = FastAPI(
    title="Robotics Textbook RAG Chatbot API",
    description="API for the robotics textbook chatbot with Retrieval Augmented Generation",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(chat.router)

@app.get("/")
async def read_root():
    return {"message": "Welcome to the Robotics Textbook RAG Chatbot API"}

@app.get("/health")
async def health():
    return {"status": "healthy", "message": "RAG Chatbot API is running"}
