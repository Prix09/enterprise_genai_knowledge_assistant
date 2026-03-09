from pydantic import BaseModel

class EvaluationRequest(BaseModel):
    reference: str       # Ground truth answer
    generated: str       # Model generated answer

class EvaluationResponse(BaseModel):
    relevance: int
    faithfulness: int
    completeness: int
    overall: int
