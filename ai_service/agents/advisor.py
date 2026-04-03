from langchain_groq import ChatGroq
from langchain_core.tools import tool
from langchain.agents import create_tool_calling_agent, AgentExecutor
from langchain_core.prompts import ChatPromptTemplate
import yfinance as yf

# Tool 1: Get Stock Price
@tool
def get_stock_price(ticker: str) -> str:
    """Fetch the current stock price and basic info for a given ticker symbol (e.g. AAPL, MSFT)."""
    try:
        stock = yf.Ticker(ticker)
        info = stock.info
        price = info.get('currentPrice', info.get('regularMarketPrice', 'Unknown'))
        name = info.get('shortName', ticker)
        return f"The current price for {name} ({ticker}) is ${price}."
    except Exception as e:
        return f"Error fetching data for {ticker}: {e}"

# Tool 2: Get Company News
@tool
def get_company_news(ticker: str) -> str:
    """Fetch recent news headlines for a given ticker symbol to understand market sentiment."""
    try:
        stock = yf.Ticker(ticker)
        news = stock.news
        headlines = [item['title'] for item in news[:5]]
        if not headlines:
            return f"No recent news found for {ticker}."
        return "\n".join([f"- {h}" for h in headlines])
    except Exception as e:
        return f"Error fetching news for {ticker}: {e}"

# Setup the agent
def get_advisor_response(message: str, portfolio: list) -> str:
    llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0.2)
    
    tools = [get_stock_price, get_company_news]
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an expert AI financial advisor. Use the tools provided to fetch real-time data and news to answer the user's questions. Base your advice on data. Here is the user's current portfolio: {portfolio}"),
        ("human", "{input}"),
        ("placeholder", "{agent_scratchpad}"),
    ])
    
    agent = create_tool_calling_agent(llm, tools, prompt)
    agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)
    
    port_str = ", ".join([f"{p.get('ticker')} ({p.get('shares', 0)} shares)" for p in portfolio]) if portfolio else "Empty Portfolio"
    
    response = agent_executor.invoke({
        "input": message,
        "portfolio": port_str
    })
    
    return response["output"]
