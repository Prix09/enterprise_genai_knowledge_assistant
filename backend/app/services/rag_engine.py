import requests
import os
from app.services.embeddings import embed_text
from app.services.vector_store import vector_store


def rag_answer(query: str) -> str:
    query_vector = embed_text([query])[0]

    # Retrieve enough chunks to summarize the document context properly for Groq
    retrieved_chunks = vector_store.search(query_vector, top_k=20)

    if not retrieved_chunks:
        yield "No relevant information found. Please upload documents first."
        return

    # Utilize large context windows (128k supported)
    context = "\n".join(chunk[:800] for chunk in retrieved_chunks)

    # Prompt specific for business insights as requested
    prompt = f"""Provide detailed business insights utilizing ONLY the context.
Context: {context}
Question: {query}
Answer:"""

    try:
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            yield "Error: GROQ_API_KEY not found in environment variables."
            return

        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {api_key}"
            },
            json={
                "model": "llama-3.1-8b-instant", # Extremely fast and handles strict context logic well
                "messages": [
                    {"role": "system", "content": "You are a professional enterprise assistant. Provide business insights using ONLY the context provided."},
                    {"role": "user", "content": prompt}
                ],
                "stream": True,
                "temperature": 0.2
            },
            stream=True,
            timeout=15
        )

        if response.status_code != 200:
            yield f"Groq API error: {response.text}"
            return

        # Parse Server-Sent Events from Groq (OpenAI format)
        for line in response.iter_lines():
            if line:
                decoded_line = line.decode('utf-8')
                if decoded_line.startswith("data: ") and decoded_line != "data: [DONE]":
                    import json
                    try:
                        chunk_str = decoded_line[6:] # strip "data: " prefix
                        chunk = json.loads(chunk_str)
                        if "choices" in chunk and len(chunk["choices"]) > 0:
                            delta = chunk["choices"][0].get("delta", {})
                            if "content" in delta:
                                yield delta["content"]
                    except:
                        pass
        
    except requests.exceptions.ConnectionError:
        yield "Error: Unable to connect to Groq Cloud."
    except Exception as e:
        yield f"Unexpected error: {str(e)}"