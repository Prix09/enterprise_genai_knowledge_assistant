from fastapi import APIRouter, UploadFile, File
import os
from app.services.pdf_loader import extract_text_from_pdf
from app.services.text_cleaner import clean_text
from app.services.chunker import chunk_text
from app.services.embeddings import embed_text
from app.services.vector_store import vector_store
from app.models.document_models import DocumentUploadResponse

router = APIRouter(tags=["Documents"])

UPLOAD_DIR = "uploads/"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile = File(...)):
    print(f"DEBUG: Receiving upload for {file.filename}")
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    # Save file
    try:
        with open(file_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
        print(f"DEBUG: Successfully saved {file.filename} to {file_path}")
    except Exception as e:
        print(f"DEBUG: Error saving file: {str(e)}")
        raise e

    # Process document
    print(f"DEBUG: Extracting text from {file.filename}")
    text = extract_text_from_pdf(file_path)
    print(f"DEBUG: Extracted {len(text)} characters")
    cleaned = clean_text(text)
    chunks = chunk_text(cleaned)
    print(f"DEBUG: Created {len(chunks)} chunks")

    # Embed + store vectors
    vectors = embed_text(chunks)
    vector_store.add_vectors(vectors, chunks)

    return DocumentUploadResponse(
        message="Document processed successfully!",
        chunks=len(chunks)
    )
