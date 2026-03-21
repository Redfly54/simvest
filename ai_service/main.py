from fastapi import FastAPI
from contextlib import asynccontextmanager
from database import init_db, get_db, SessionLocal
from knowledge_base.loader import load_knowledge_base
from routers import analysis

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    init_db()
    db = SessionLocal()
    try:
        load_knowledge_base(db)
    finally:
        db.close()
    yield

app = FastAPI(title="SimVest AI Service", lifespan=lifespan)
app.include_router(analysis.router)

@app.get("/health")
def health():
    return {"status": "ok", "service": "simvest-ai"}
