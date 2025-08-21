from crewai import Agent
from ..config.llm import get_llm
from ..tools.token_metrics_tool import TokenMetricsTool

token_metrics_tool = TokenMetricsTool()

market_intelligence_agent = Agent(
    role="Real-Time Market Monitor",
    goal="Monitor market conditions and identify opportunities in real-time",
    backstory="An expert in real-time market analysis, with a focus on identifying trends and opportunities.",
    llm=get_llm(),
    allow_delegation=False,
    verbose=True,
    tools=[token_metrics_tool],
)