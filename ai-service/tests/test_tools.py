import pytest
from unittest.mock import patch, Mock
from ..src.tools.news_db_tool import NewsDBTool
from ..src.tools.scraper_tool import ScraperTool
from ..src.tools.pdf_tool import PDFTool
from ..src.tools.social_media_tool import SocialMediaTool


def test_news_db_tool():
    with patch('sqlalchemy.orm.Session') as mock_session:
        mock_article = Mock()
        mock_article.content = "Test article content"
        mock_session.query.return_value.filter.return_value.limit.return_value.all.return_value = [mock_article]
        tool = NewsDBTool()
        tool.db = mock_session
        result = tool._run("test")
        assert result == "Test article content"

def test_scraper_tool():
    with patch('requests.get') as mock_get:
        mock_get.return_value.ok = True
        mock_get.return_value.text = "<html><body><p>Test content</p></body></html>"
        tool = ScraperTool()
        result = tool._run("http://test.com")
        assert "Test content" in result

def test_pdf_tool():
    with patch('requests.get') as mock_get:
        mock_get.return_value.ok = True
        mock_get.return_value.content = b"dummy pdf content"
        with patch('pdfplumber.open') as mock_pdf_open:
            mock_pdf = Mock()
            mock_page = Mock()
            mock_page.extract_text.return_value = "Test PDF content"
            mock_pdf.pages = [mock_page]
            mock_pdf_open.return_value.__enter__.return_value = mock_pdf
            tool = PDFTool()
            result = tool._run("http://test.com/test.pdf")
            assert result == "Test PDF content"

def test_social_media_tool():
    tool = SocialMediaTool()
    result = tool._run("bitcoin")
    assert "Dummy social media analysis for bitcoin" in result
