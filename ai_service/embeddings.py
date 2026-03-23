import numpy as np
import httpx
from config import settings

# Model multilingual — akurat untuk konten Bahasa Indonesia
# multilingual-e5-small dipilih karena output 384 dim (sama dengan schema pgvector kita)
MODEL = "intfloat/multilingual-e5-small"
HF_API_URL = f"https://router.huggingface.co/hf-inference/models/{MODEL}/pipeline/feature-extraction"

def _call_api(texts: list[str]) -> list[list[float]]:
    response = httpx.post(
        HF_API_URL,
        headers={"Authorization": f"Bearer {settings.huggingface_api_key}"},
        json={"inputs": texts, "options": {"wait_for_model": True}},
        timeout=60.0,
    )
    response.raise_for_status()
    return response.json()

def _to_sentence_embeddings(raw) -> list[list[float]]:
    """Mean pool token embeddings jika perlu, lalu normalize."""
    arr = np.array(raw, dtype=np.float32)
    if arr.ndim == 3:
        arr = arr.mean(axis=1)
    norms = np.linalg.norm(arr, axis=1, keepdims=True)
    arr = arr / np.clip(norms, 1e-8, None)
    return arr.tolist()

class EmbeddingService:
    def embed(self, text: str) -> list[float]:
        """Embed query — pakai prefix 'query:' sesuai E5 model spec."""
        raw = _call_api([f"query: {text}"])
        return _to_sentence_embeddings(raw)[0]

    def embed_batch(self, texts: list[str]) -> list[list[float]]:
        """Embed dokumen knowledge base — pakai prefix 'passage:' sesuai E5 model spec."""
        prefixed = [f"passage: {t}" for t in texts]
        raw = _call_api(prefixed)
        return _to_sentence_embeddings(raw)

embedding_service = EmbeddingService()
