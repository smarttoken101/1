from crewai import Agent
from ..config.llm import get_llm

sentiment_agent = Agent(
    role="Crypto Sentiment Analyst",
    goal="Analyze news sentiment and social media buzz for cryptocurrency tokens",
    backstory="An expert in analyzing sentiment in financial markets, with a focus on cryptocurrencies.",
    llm=get_llm(),
    allow_delegation=False,
    verbose=True,
)
