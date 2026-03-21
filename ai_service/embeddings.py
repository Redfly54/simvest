import httpx
from config import settings

HF_API_URL = f"https://api-inference.huggingface.co/pipeline/feature-extraction/{settings.embedding_model}"

class EmbeddingService:
    def __init__(self):
        self.headers = {"Authorization": f"Bearer {settings.huggingface_api_key}"}

    def _call_api(self, texts: list[str]) -> list[list[float]]:
        response = httpx.post(
            HF_API_URL,
            headers=self.headers,
            json={"inputs": texts, "options": {"wait_for_model": True}},
            timeout=30.0,
        )
        response.raise_for_status()
        return response.json()

    def embed(self, text: str) -> list[float]:
        result = self._call_api([text])
        return result[0]

    def embed_batch(self, texts: list[str]) -> list[list[float]]:
        return self._call_api(texts)

embedding_service = EmbeddingService()
