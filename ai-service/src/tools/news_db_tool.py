from langchain_core.tools import BaseTool
from sqlalchemy.orm import Session
from ..config.database import SessionLocal
from ..models.news_article import NewsArticle

class NewsDBTool(BaseTool):
    name: str = "News Database Query Tool"
    description: str = "A tool to query the news articles database."
    db: Session = SessionLocal()

    def _run(self, query: str) -> str:
        try:
            articles = self.db.query(NewsArticle).filter(NewsArticle.content.ilike(f"%{query}%")).limit(10).all()
            return "\n".join([str(article.content) for article in articles])
        except Exception as e:
            return f"Error: Failed to query news database: {e}"
