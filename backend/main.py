from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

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

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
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
def ask_question(request: QuestionRequest):

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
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