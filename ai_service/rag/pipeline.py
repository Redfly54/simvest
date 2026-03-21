from sqlalchemy.orm import Session
from .retriever import RAGRetriever

class RAGPipeline:
    def __init__(self, db: Session):
        self.retriever = RAGRetriever(db)

    def build_context(self, weak_dimensions: list[str], market_scenario: str) -> str:
        """Build RAG context string for Claude prompt"""
        chunks = self.retriever.retrieve_for_biases(weak_dimensions)

        # Also get scenario context
        scenario_chunks = self.retriever.retrieve(
            f"{market_scenario} market scenario investor behavior",
            category="scenarios",
            top_k=1
        )
        chunks.extend(scenario_chunks)

        if not chunks:
            return ""

        context_parts = ["=== RELEVANT KNOWLEDGE BASE ==="]
        for chunk in chunks:
            context_parts.append(f"\n[{chunk['category'].upper()}]\n{chunk['content'][:800]}")

        return "\n".join(context_parts)
