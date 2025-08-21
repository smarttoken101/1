import pytest
from unittest.mock import patch
from ..src.crews.comprehensive_analysis_crew import ComprehensiveAnalysisCrew

@patch('crewai.Crew.kickoff')
def test_crew_run(mock_kickoff):
    mock_kickoff.return_value = "Crew kickoff successful"
    data_context = {
        "tokenData": {},
        "newsArticles": [],
        "socialMediaData": [],
        "marketData": {},
    }
    crew = ComprehensiveAnalysisCrew(data_context)
    result = crew.run()
    assert result == "Crew kickoff successful"
    mock_kickoff.assert_called_once_with(inputs={'data_context': data_context})

@patch('crewai.Crew')
def test_full_crew_execution(MockCrew):
    data_context = {
        "tokenData": {"symbol": "BTC"},
        "newsArticles": [{"content": "Bitcoin is up"}],
        "socialMediaData": [{"content": "Bitcoin to the moon"}],
        "marketData": {},
    }
    crew_instance = MockCrew.return_value
    crew_instance.kickoff.return_value = {"final_score": 85}

    crew = ComprehensiveAnalysisCrew(data_context)
    result = crew.run()

    assert result == {"final_score": 85}
    MockCrew.assert_called_once()
    crew_instance.kickoff.assert_called_once_with(inputs={'data_context': data_context})
