from crewai import Agent
from ..config.llm import get_llm

portfolio_agent = Agent(
    role="Portfolio Optimization Specialist",
    goal="Provide portfolio management and risk optimization recommendations",
    backstory="A seasoned portfolio manager with a deep understanding of risk management and optimization strategies.",
    llm=get_llm(),
    allow_delegation=False,
    verbose=True,
)
