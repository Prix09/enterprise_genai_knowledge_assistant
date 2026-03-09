from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.web_scraper import scrape_website
from app.services.embeddings import embed_text
from app.services.vector_store import vector_store

router = APIRouter()


class ScrapeRequest(BaseModel):
    url: str


@router.post("/scrape")
def scrape_url(request: ScrapeRequest):

    content = scrape_website(request.url)

    if not content:
        raise HTTPException(status_code=400, detail="Failed to scrape website")

    chunks = [content[i:i+500] for i in range(0, len(content), 500)]

    vectors = embed_text(chunks)

    # FIX HERE
    vector_store.add_vectors(vectors, chunks)

    return {
        "message": "Website added to knowledge base",
        "chunks_added": len(chunks)
    }