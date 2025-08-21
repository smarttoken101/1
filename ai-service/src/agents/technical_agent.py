from crewai import Agent
from ..config.llm import get_llm
from ..tools.token_metrics_tool import TokenMetricsTool

token_metrics_tool = TokenMetricsTool()

technical_agent = Agent(
    role="Technical Analysis Specialist",
    goal="Perform comprehensive technical analysis and identify trading opportunities",
    backstory="A seasoned technical analyst with a deep understanding of chart patterns and indicators.",
    llm=get_llm(),
    tools=[token_metrics_tool],
    allow_delegation=False,
    verbose=True,
)