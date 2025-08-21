from crewai import Crew, Task, Process
from ..agents.sentiment_agent import sentiment_agent
from ..agents.research_agent import research_agent
from ..agents.vision_agent import vision_agent
from ..agents.technical_agent import technical_agent
from ..agents.market_intelligence_agent import market_intelligence_agent
from ..agents.portfolio_agent import portfolio_agent
from ..agents.defi_agent import defi_agent
from ..agents.master_agent import master_agent

class ComprehensiveAnalysisCrew:
    def __init__(self, data_context):
        self.data_context = data_context

    def run(self):
        sentiment_task = Task(
            description="Analyze the sentiment of the provided news articles and social media data.",
            agent=sentiment_agent,
            expected_output="A sentiment score between 0 and 100, with a confidence score and a brief summary of the sentiment.",
        )
        research_task = Task(
            description="Conduct comprehensive research on the token's tokenomics, market position, and fundamentals.",
            agent=research_agent,
            expected_output="A research score between 0 and 100, with a confidence score and a detailed report on the token's fundamentals.",
        )
        vision_task = Task(
            description="Analyze the token's whitepaper, charts, and any other visual content for technical insights.",
            agent=vision_agent,
            expected_output="A vision score between 0 and 100, with a confidence score and a summary of the visual analysis.",
        )
        technical_task = Task(
            description="Perform a comprehensive technical analysis of the token's price chart and identify any trading opportunities.",
            agent=technical_agent,
            expected_output="A technical analysis score between 0 and 100, with a confidence score and a summary of the technical analysis.",
        )
        market_intelligence_task = Task(
            description="Monitor the real-time market conditions for the token and identify any opportunities or threats.",
            agent=market_intelligence_agent,
            expected_output="A market intelligence score between 0 and 100, with a confidence score and a summary of the market conditions.",
        )
        portfolio_task = Task(
            description="Analyze the token's fit within a diversified portfolio and provide risk optimization recommendations.",
            agent=portfolio_agent,
            expected_output="A portfolio fit score between 0 and 100, with a confidence score and a summary of the portfolio analysis.",
        )
        defi_task = Task(
            description="Analyze the DeFi protocols associated with the token and evaluate their on-chain metrics.",
            agent=defi_agent,
            expected_output="A DeFi score between 0 and 100, with a confidence score and a summary of the DeFi analysis.",
        )
        master_task = Task(
            description="Synthesize all the analysis from the other agents into a comprehensive investment recommendation.",
            agent=master_agent,
            expected_output="A final score between 0 and 100, a recommendation (Strong Buy, Buy, Hold, Sell, Strong Sell), a confidence score, and a detailed report.",
            context=[
                sentiment_task,
                research_task,
                vision_task,
                technical_task,
                market_intelligence_task,
                portfolio_task,
                defi_task,
            ],
        )

        crew = Crew(
            agents=[
                sentiment_agent,
                research_agent,
                vision_agent,
                technical_agent,
                market_intelligence_agent,
                portfolio_agent,
                defi_agent,
                master_agent,
            ],
            tasks=[
                sentiment_task,
                research_task,
                vision_task,
                technical_task,
                market_intelligence_task,
                portfolio_task,
                defi_task,
                master_task,
            ],
            verbose=True,
            memory=True,
            process=Process.parallel,
        )

        try:
            result = crew.kickoff(inputs={'data_context': self.data_context})
            if not result:
                raise Exception("Crew kickoff returned no result")
            return self._format_result(result)
        except Exception as e:
            print(f"Error during crew execution: {e}")
            return None

    def _format_result(self, result):
        # This is a placeholder for the actual result formatting logic
        # It should transform the raw crew output into the AIAnalysisResponse structure
        return {
            "analysisId": "dummy-id",
            "tokenSymbol": self.data_context.get("tokenData", {}).get("symbol", "UNKNOWN"),
            "overallScore": result.get("final_score", 0),
            "recommendation": result.get("recommendation", "Hold"),
            "confidence": result.get("confidence_score", 0),
            "individualScores": {
                "sentiment": result.get("sentiment", {}),
                "research": result.get("research", {}),
                "vision": result.get("vision", {}),
                "technical": result.get("technical", {}),
                "marketIntelligence": result.get("market_intelligence", {}),
                "portfolio": result.get("portfolio", {}),
                "defi": result.get("defi", {}),
                "regulatory": {},
                "crossChain": {},
                "mev": {},
                "behavioral": {},
                "futureTech": {},
            },
            "masterAnalysis": result,
            "riskAssessment": {},
            "executionTime": 0,
            "agentExecutionDetails": [],
        }
