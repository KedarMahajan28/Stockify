from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv
import yfinance as yf

from agents.advisor import get_advisor_response
from rag.sec_filings import query_sec_filings
from agents.briefing import generate_daily_briefing

load_dotenv()

app = FastAPI(title="AI Stock Advisor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    portfolio: Optional[List[dict]] = []

class ChatResponse(BaseModel):
    response: str
    
class RagRequest(BaseModel):
    query: str
    ticker: str

class BriefingRequest(BaseModel):
    tickers: List[str]

@app.get("/")
def health_check():
    return {"status": "ok", "message": "AI Service is running"}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_advisor(req: ChatRequest):
    try:
        if not os.getenv("GROQ_API_KEY"):
             return ChatResponse(response="Warning: GROQ_API_KEY is not set in the ai_service/.env file.")
             
        answer = get_advisor_response(req.message, req.portfolio)
        return ChatResponse(response=answer)
    except Exception as e:
        print(f"Error in chat: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/rag/query")
async def rag_query(req: RagRequest):
    try:
        answer = query_sec_filings(req.ticker, req.query)
        return {"response": answer}
    except Exception as e:
        print(f"Error in RAG: {e}")
        raise HTTPException(status_code=500, detail=str(e))
        
@app.post("/api/briefing", response_model=ChatResponse)
async def create_briefing(req: BriefingRequest):
    try:
        if not os.getenv("GROQ_API_KEY"):
             return ChatResponse(response="Warning: GROQ_API_KEY is not set.")
        
        briefing = generate_daily_briefing(req.tickers)
        return ChatResponse(response=briefing)
    except Exception as e:
        print(f"Error in briefing: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/historical/{ticker}")
async def get_historical_data(ticker: str):
    try:
        stock = yf.Ticker(ticker)
        # Get last 30 days
        hist = stock.history(period="1mo")
        if hist.empty:
            return {"xValues": [], "yValues": [], "todaysData": {}}
            
        # Format dates as YYYY-MM-DD
        dates = hist.index.strftime('%Y-%m-%d').tolist()
        closes = hist['Close'].tolist()
        
        # Grab today's data structure to match frontend expectations
        latest = hist.iloc[-1]
        todays_data = {
            "1. open": round(latest["Open"], 2),
            "2. high": round(latest["High"], 2),
            "3. low": round(latest["Low"], 2),
            "4. close": round(latest["Close"], 2)
        }
        
        return {
            "xValues": dates,
            "yValues": closes,
            "todaysData": todays_data
        }
    except Exception as e:
        print(f"Error in historical data: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
