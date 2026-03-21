import os
import uuid
from pathlib import Path
from sqlalchemy.orm import Session
from database import KnowledgeChunk
from embeddings import embedding_service
from config import settings

def load_knowledge_base(db: Session):
    """Load all .md files from knowledge_base directory into pgvector"""
    kb_path = Path(settings.knowledge_base_path)
    loaded = 0

    # Check if already loaded
    existing = db.query(KnowledgeChunk).count()
    if existing > 0:
        print(f"Knowledge base already loaded ({existing} chunks)")
        return existing

    for md_file in kb_path.rglob("*.md"):
        content = md_file.read_text(encoding="utf-8")
        category = md_file.parent.name
        chunk_id = f"{category}_{md_file.stem}"

        # Extract tags from frontmatter if exists
        tags = []
        if content.startswith("---"):
            try:
                frontmatter_end = content.index("---", 3)
                frontmatter = content[3:frontmatter_end]
                for line in frontmatter.split("\n"):
                    if line.startswith("tags:"):
                        tags_str = line.replace("tags:", "").strip()
                        tags = [t.strip().strip("[]") for t in tags_str.split(",")]
            except:
                pass

        embedding = embedding_service.embed(content)

        chunk = KnowledgeChunk(
            id=chunk_id,
            content=content,
            category=category,
            tags=tags,
            embedding=embedding
        )
        db.merge(chunk)
        loaded += 1

    db.commit()
    print(f"Loaded {loaded} knowledge chunks into pgvector")
    return loaded
