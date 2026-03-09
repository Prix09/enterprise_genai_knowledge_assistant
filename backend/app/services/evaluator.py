import os
import requests
import json

def evaluate_response(reference: str, generated: str) -> dict:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return {"relevance": 0, "faithfulness": 0, "completeness": 0, "overall": 0}

    prompt = f"""
You are an expert evaluator assessing an AI's answer.
Reference text (Ground Truth): {reference}
Generated answer: {generated}

Provide a JSON object exactly like this with integer values from 0 to 100:
{{"relevance": 95, "faithfulness": 90, "completeness": 85}}
"""
    try:
        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
            json={
                "model": "llama-3.1-8b-instant",
                "messages": [{"role": "user", "content": prompt}],
                "temperature": 0.0,
                "response_format": {"type": "json_object"}
            },
            timeout=10
        )
        data = response.json()
        content = data["choices"][0]["message"]["content"]
        scores = json.loads(content)
        
        rel = int(scores.get("relevance", 0))
        fai = int(scores.get("faithfulness", 0))
        com = int(scores.get("completeness", 0))
        overall = int((rel + fai + com) / 3.0)
        
        return {
            "relevance": rel,
            "faithfulness": fai,
            "completeness": com,
            "overall": overall
        }
    except Exception as e:
        return {"relevance": 0, "faithfulness": 0, "completeness": 0, "overall": 0}
