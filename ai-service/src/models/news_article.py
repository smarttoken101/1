from sqlalchemy import Column, String, DateTime, Float
from ..config.database import Base
import uuid

class NewsArticle(Base):
    __tablename__ = "news_articles"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, index=True)
    content = Column(String)
    source = Column(String)
    published_at = Column(DateTime)
    url = Column(String, unique=True)
    content_hash = Column(String, unique=True)
    sentiment_score = Column(Float)
    sentiment_confidence = Column(Float)
    sentiment_model = Column(String)
    processed_at = Column(DateTime)
