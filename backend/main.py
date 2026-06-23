from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
import os

# Add current dir to path to import agents
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from agents.graph import run_air_quality_agents, get_rag_response

app = FastAPI(title="AeroGuard AI API", version="2.0.0")

# Allow CORS for local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    city_id: str
    question: str
    language: str = "English"

@app.get("/")
def read_root():
    return {"status": "ok", "message": "AeroGuard AI API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/api/analyze/{city_id}")
def analyze_city(city_id: str, profile: str = "General Public", language: str = "English"):
    """
    Runs the multi-agent LangGraph workflow for a given city.
    """
    try:
        result = run_air_quality_agents(city_id, profile, language)
        return {
            "status": "success",
            "data": result
        }
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

@app.post("/api/chat")
def chat_endpoint(req: ChatRequest):
    """
    RAG Chatbot Endpoint.
    """
    try:
        response = get_rag_response(req.city_id, req.question, req.language)
        return {
            "status": "success",
            "answer": response
        }
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }
