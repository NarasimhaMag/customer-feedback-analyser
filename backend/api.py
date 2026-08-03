from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import types
from fastapi.middleware.cors import CORSMiddleware
from database import init_db, save_results, load_history

load_dotenv()
client = genai.Client()

app = FastAPI()

init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Review(BaseModel):
    text: str


class Analysis(BaseModel):
    label: str
    score: int
    theme: str

@app.post("/analyse")
def analyze(review: Review):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=(
            "Analyze this customer review.\n"
            "label must be 'positive', 'negative', or 'neutral'.\n"
            "score must be a number from 1 (very bad) to 5 (very good).\n"
            "theme must be one lowercase word for the main topic"
            "(for example: delivery, taste, price, service, quality).\n"
            f"Review: {review.text}"
        
        ),
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=Analysis,
        ),
    )
    return response.parsed

@app.post("/save")
def save(data: list[dict]):
    save_results(data)
    return {"message": "Saved successfully"}

@app.get("/history")
def history():
    rows = load_history()
    return [
        {
            "review": r[0],
            "label": r[1],
            "score": r[2],
            "theme": r[3]
        }
        for r in rows
    ]



