import logging
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from src.config.database import get_db
from pydantic import BaseModel

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AnalysisRequest(BaseModel):
    tokenSymbol: str
    userId: str
    forceRefresh: bool = False
    dataContext: dict

app = FastAPI()

@app.get("/health")
def read_root():
    return {"status": "OK"}

from src.crews.comprehensive_analysis_crew import ComprehensiveAnalysisCrew

from tenacity import retry, stop_after_attempt, wait_fixed

@app.post("/analyze")
@retry(stop=stop_after_attempt(3), wait=wait_fixed(2))
def analyze_token(request: AnalysisRequest, db: Session = Depends(get_db)):
    logger.info(f"Received analysis request for token: {request.tokenSymbol}")
    crew = ComprehensiveAnalysisCrew(request.dataContext)
    try:
        result = crew.run()
        logger.info(f"Analysis complete for token: {request.tokenSymbol}")
        return result
    except Exception as e:
        logger.error(f"Error during analysis for token: {request.tokenSymbol}", exc_info=True)
        raise e
