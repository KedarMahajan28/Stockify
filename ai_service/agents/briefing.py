from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
import yfinance as yf

def generate_daily_briefing(tickers: list) -> str:
    """Takes a list of tickers, fetches market data/news, and generates a summarized executive briefing."""
    if not tickers:
        return "You have no stocks in your portfolio to summarize today."
        
    llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0.3)
    
    context = ""
    for ticker in tickers:
        try:
            stock = yf.Ticker(ticker)
            info = stock.info
            price = info.get('currentPrice', 'Unknown')
            name = info.get('shortName', ticker)
            
            news = stock.news
            headlines = [item['title'] for item in news[:3]]
            
            context += f"\nCompany: {name} ({ticker})\n"
            context += f"Current Price: ${price}\n"
            context += "Recent News:\n" + "\n".join([f"- {h}" for h in headlines]) + "\n"
        except Exception as e:
            context += f"\nCould not fetch data for {ticker}: {e}\n"
    
    prompt = PromptTemplate.from_template(
        """You are an elite financial analyst providing a highly professional morning briefing to an investor.
        Review the following data for the investor's portfolio:
        {data}
        
        Write a concise, 3-paragraph executive summary highlighting:
        1. General sentiment and notable price action.
        2. Key news events driving these stocks today.
        3. Potential risks or things to watch out for.
        
        Use markdown formatting for readability."""
    )
    
    chain = prompt | llm
    response = chain.invoke({"data": context})
    
    return response.content
