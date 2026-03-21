from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "postgresql://simvest:simvest@localhost:5432/simvest"
    anthropic_api_key: str = ""
    huggingface_api_key: str = ""
    claude_model: str = "claude-sonnet-4-6"
    embedding_model: str = "sentence-transformers/all-MiniLM-L6-v2"
    knowledge_base_path: str = "knowledge_base"

    class Config:
        env_file = ".env"

settings = Settings()
