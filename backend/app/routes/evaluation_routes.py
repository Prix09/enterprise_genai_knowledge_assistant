from fastapi import APIRouter
from app.models.evaluation_models import EvaluationRequest, EvaluationResponse
from app.services.evaluator import evaluate_response

router = APIRouter()

@router.post("/", response_model=EvaluationResponse)
def evaluate(data: EvaluationRequest):
    result = evaluate_response(data.reference, data.generated)

    return EvaluationResponse(
        relevance=result["relevance"],
        faithfulness=result["faithfulness"],
        completeness=result["completeness"],
        overall=result["overall"]
    )
