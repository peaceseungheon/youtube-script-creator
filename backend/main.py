from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from dotenv import load_dotenv
import os

load_dotenv()
import utils.extractor as extractor
import utils.generator as generator

app = FastAPI(title="Military Script Generator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateRequest(BaseModel):
    urls: List[str]

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Military Script Generator API is running"}

@app.post("/api/generate-script")
async def generate_script(req: GenerateRequest):
    if not req.urls:
        raise HTTPException(status_code=400, detail="No URLs provided")
    
    # 1. Extract content from URLs
    extracted_data = []
    for url in req.urls:
        data = extractor.extract_content(url)
        extracted_data.append(data)
    
    # 2. Generate final script using LLM
    try:
        script = generator.generate_military_script(extracted_data)
        return {"status": "success", "script": script, "sources": extracted_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")
