from crewai import Agent
from ..config.llm import get_llm

vision_agent = Agent(
    role="Document and Visual Content Analyst",
    goal="Analyze whitepapers, charts, and visual content for technical insights",
    backstory="An expert in analyzing visual data, with a focus on financial charts and technical documents.",
    llm=get_llm(),
    allow_delegation=False,
    verbose=True,
)
