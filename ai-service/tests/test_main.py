from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from ..main import app
from ..src.config.database import get_db, Base

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "OK"}

from unittest.mock import patch

def test_analyze_token():
    with patch('ai-service.src.crews.comprehensive_analysis_crew.ComprehensiveAnalysisCrew.run') as mock_run:
        mock_run.return_value = {"final_score": 85}
        response = client.post(
            "/analyze",
            json={
                "tokenSymbol": "BTC",
                "userId": "user_123",
                "dataContext": {},
            },
        )
        assert response.status_code == 200
        assert response.json() == {"final_score": 85}
