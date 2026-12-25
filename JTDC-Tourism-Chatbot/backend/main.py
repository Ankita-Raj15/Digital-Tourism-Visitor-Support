from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.chatbot import get_response


app = FastAPI(
    title="JTDC Tourism Assistant",
    description="Prototype chatbot for JTDC tourism services",
    version="1.0.0"
)


# Allow our local frontend to communicate with the backend.
# For a production deployment, this would be restricted
# to approved JTDC domains.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "status": "running",
        "name": "JTDC Tourism Assistant",
        "version": "1.0.0"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.post("/api/chat")
def chat(request: ChatRequest):
    return get_response(request.message)
