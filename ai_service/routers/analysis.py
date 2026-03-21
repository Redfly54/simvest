from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import uuid
from database import get_db, AnalysisResult
from analyzer.behavioral import SessionData, compute_behavioral_signals
from analyzer.claude_client import ClaudeAnalyzer
from rag.pipeline import RAGPipeline

router = APIRouter(prefix="/api/analysis", tags=["analysis"])
claude_analyzer = ClaudeAnalyzer()

@router.post("/analyze")
async def analyze_session(session_data: SessionData, db: Session = Depends(get_db)):
    try:
        # 1. Compute behavioral signals
        signals = compute_behavioral_signals(session_data)

        # 2. RAG: retrieve relevant knowledge
        rag_pipeline = RAGPipeline(db)
        rag_context = rag_pipeline.build_context(
            weak_dimensions=signals.weak_dimensions,
            market_scenario=session_data.market_scenario
        )

        # 3. Claude analysis
        analysis = claude_analyzer.analyze(session_data, signals, rag_context)

        # 4. Save to DB
        result = AnalysisResult(
            id=str(uuid.uuid4()),
            session_id=session_data.session_id,
            profile=analysis["profile"],
            readiness_score=analysis["readiness_score"],
            dimension_scores=analysis["dimension_scores"],
            critical_moments=analysis["critical_moments"],
            narrative=analysis["narrative"],
            top_improvements=analysis["top_improvements"],
            raw_signals=signals.model_dump()
        )
        db.add(result)
        db.commit()

        return {"success": True, "analysis": analysis}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/result/{session_id}")
async def get_result(session_id: str, db: Session = Depends(get_db)):
    result = db.query(AnalysisResult).filter(
        AnalysisResult.session_id == session_id
    ).first()

    if not result:
        raise HTTPException(status_code=404, detail="Analysis not found")

    return {
        "session_id": result.session_id,
        "profile": result.profile,
        "readiness_score": result.readiness_score,
        "dimension_scores": result.dimension_scores,
        "critical_moments": result.critical_moments,
        "narrative": result.narrative,
        "top_improvements": result.top_improvements
    }
