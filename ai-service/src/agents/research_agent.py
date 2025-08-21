from crewai import Agent
from ..config.llm import get_llm

research_agent = Agent(
    role="Cryptocurrency Research Analyst",
    goal="Conduct comprehensive research on tokenomics, market position, and fundamentals",
    backstory="An expert in cryptocurrency research, with a deep understanding of tokenomics and market dynamics.",
    llm=get_llm(),
    allow_delegation=False,
    verbose=True,
)
