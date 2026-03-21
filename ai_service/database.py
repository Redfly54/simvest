from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from pgvector.sqlalchemy import Vector
from sqlalchemy import Column, String, Integer, Text, DateTime, JSON
from datetime import datetime
from config import settings

engine = create_engine(settings.database_url)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

class Base(DeclarativeBase):
    pass

class KnowledgeChunk(Base):
    __tablename__ = "knowledge_chunks"

    id = Column(String, primary_key=True)
    content = Column(Text, nullable=False)
    category = Column(String, nullable=False)
    tags = Column(JSON, default=[])
    embedding = Column(Vector(384))  # all-MiniLM-L6-v2 dimension
    created_at = Column(DateTime, default=datetime.utcnow)

class AnalysisResult(Base):
    __tablename__ = "analysis_results"

    id = Column(String, primary_key=True)
    session_id = Column(String, nullable=False)
    profile = Column(String, nullable=False)
    readiness_score = Column(Integer, nullable=False)
    dimension_scores = Column(JSON, nullable=False)
    critical_moments = Column(JSON, nullable=False)
    narrative = Column(Text, nullable=False)
    top_improvements = Column(JSON, nullable=False)
    raw_signals = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

def init_db():
    with engine.connect() as conn:
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
        conn.commit()
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
