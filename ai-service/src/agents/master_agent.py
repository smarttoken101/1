from crewai import Agent
from ..config.llm import get_llm

master_agent = Agent(
    role="Senior Investment Advisor",
    goal="Synthesize all analysis into comprehensive investment recommendations",
    backstory="A seasoned investment advisor with a deep understanding of financial markets and a proven track record of success.",
    llm=get_llm(),
    allow_delegation=True,
    verbose=True,
)
