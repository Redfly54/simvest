from sqlalchemy.orm import Session
from sqlalchemy import text
from database import KnowledgeChunk
from embeddings import embedding_service

class RAGRetriever:
    def __init__(self, db: Session):
        self.db = db

    def retrieve(self, query: str, category: str = None, top_k: int = 3) -> list[dict]:
        """Retrieve most relevant knowledge chunks for a query"""
        query_embedding = embedding_service.embed(query)

        # pgvector cosine similarity search
        if category:
            results = self.db.execute(
                text("""
                    SELECT id, content, category,
                           1 - (embedding <=> :embedding::vector) as similarity
                    FROM knowledge_chunks
                    WHERE category = :category
                    ORDER BY embedding <=> :embedding::vector
                    LIMIT :top_k
                """),
                {"embedding": str(query_embedding), "category": category, "top_k": top_k}
            ).fetchall()
        else:
            results = self.db.execute(
                text("""
                    SELECT id, content, category,
                           1 - (embedding <=> :embedding::vector) as similarity
                    FROM knowledge_chunks
                    ORDER BY embedding <=> :embedding::vector
                    LIMIT :top_k
                """),
                {"embedding": str(query_embedding), "top_k": top_k}
            ).fetchall()

        return [
            {"id": r.id, "content": r.content, "category": r.category, "similarity": r.similarity}
            for r in results
        ]

    def retrieve_for_biases(self, weak_dimensions: list[str]) -> list[dict]:
        """Retrieve relevant chunks based on user's weak behavioral dimensions"""
        all_chunks = []
        seen_ids = set()

        queries = {
            "panic_selling": "panic selling behavior how to overcome emotional selling",
            "fomo": "FOMO fear of missing out investing behavior overcome",
            "overconfidence": "overconfidence bias overtrading investing",
            "loss_aversion": "loss aversion holding losing positions disposition effect",
            "herd_mentality": "herd mentality following crowd investing behavior",
            "diversification": "portfolio diversification risk management"
        }

        for dimension in weak_dimensions:
            if dimension in queries:
                chunks = self.retrieve(queries[dimension], top_k=2)
                for chunk in chunks:
                    if chunk["id"] not in seen_ids:
                        all_chunks.append(chunk)
                        seen_ids.add(chunk["id"])

        return all_chunks
