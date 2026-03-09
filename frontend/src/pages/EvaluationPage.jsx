import { useState } from "react";
import EvaluationForm from "../components/evaluation/EvaluationForm";
import EvaluationResult from "../components/evaluation/EvaluationResult";

function EvaluationPage() {
  const [result, setResult] = useState(null);

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">
        Evaluation Dashboard
      </h2>

      <EvaluationForm onResult={setResult} />

      {result && <EvaluationResult result={result} />}
    </div>
  );
}

export default EvaluationPage;