import numpy as np
from huggingface_hub import InferenceClient
from config import settings

# Model multilingual — akurat untuk konten Bahasa Indonesia
# multilingual-e5-small dipilih karena output 384 dim (sama dengan schema pgvector kita)
MODEL = "intfloat/multilingual-e5-small"

_client = None

def _get_client() -> InferenceClient:
    global _client
    if _client is None:
        _client = InferenceClient(token=settings.huggingface_api_key)
    return _client

def _to_sentence_embeddings(raw) -> list[list[float]]:
    """Mean pool token embeddings jika perlu, lalu normalize. Sama persis dengan skontrak."""
    arr = np.array(raw, dtype=np.float32)
    if arr.ndim == 3:
        # [batch, seq_len, hidden] → mean pool token dimension
        arr = arr.mean(axis=1)
    # arr sekarang [batch, hidden]
    norms = np.linalg.norm(arr, axis=1, keepdims=True)
    arr = arr / np.clip(norms, 1e-8, None)
    return arr.tolist()

class EmbeddingService:
    def embed(self, text: str) -> list[float]:
        """Embed query — pakai prefix 'query:' sesuai E5 model spec."""
        client = _get_client()
        raw = client.feature_extraction([f"query: {text}"], model=MODEL)
        return _to_sentence_embeddings(raw)[0]

    def embed_batch(self, texts: list[str]) -> list[list[float]]:
        """Embed dokumen knowledge base — pakai prefix 'passage:' sesuai E5 model spec."""
        client = _get_client()
        prefixed = [f"passage: {t}" for t in texts]
        raw = client.feature_extraction(prefixed, model=MODEL)
        return _to_sentence_embeddings(raw)

embedding_service = EmbeddingService()
