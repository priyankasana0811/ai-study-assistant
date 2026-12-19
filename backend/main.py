
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

load_dotenv(Path(__file__).with_name(".env"))

api_key = os.getenv("GEMINI_API_KEY") 

if not api_key:
    raise RuntimeError("Gemini API key is missing.")

client = genai.Client(api_key=api_key)



app = FastAPI()

limiter = Limiter(key_func=get_remote_address)

app.state.limiter = limiter

app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler
)

allowed_origins = ["http://localhost:5173"]


frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Frontend and Backend connected successfully!"}

class QuestionRequest(BaseModel):
    question: str 
    

@app.post("/ask")
@limiter.limit("5/minute")
def ask_question(request: Request, body: QuestionRequest):

    question = body.question.strip()


    
    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    if len(body.question) > 1000:
        raise HTTPException(
            status_code=400,
            detail="Question must not exceed 1000 characters."
        )


    try:
        response = client.models.generate_content(
        model="gemini-3.1-flash-lite",
        contents=question
    )


        return {
            "answer": response.text or "No answer generated."
        }

    except Exception as e:
        print("Error type:", type(e).__name__)
        print("API error code:", getattr(e, "code", "Unknown"))
        print("API error status:", getattr(e, "status", "Unknown"))

        raise HTTPException(
            status_code=502,
            detail="Unable to generate an AI answer. Please try again."
        )