function EvaluationResult({ result }) {
  if (!result) return null;

  return (
    <div className="p-4 bg-white rounded shadow mt-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Evaluation Metrics:
      </h2>

      <div className="space-y-2 text-base text-gray-700">
        <p><span className="font-semibold inline-block w-32">Relevance:</span> {result.relevance}%</p>
        <p><span className="font-semibold inline-block w-32">Faithfulness:</span> {result.faithfulness}%</p>
        <p><span className="font-semibold inline-block w-32">Completeness:</span> {result.completeness}%</p>
      </div>

      <div className="mt-5 pt-4 border-t border-gray-200">
        <p className="text-lg font-bold text-gray-900">
          <span className="inline-block w-32">Overall Score:</span> {result.overall}%
        </p>
      </div>
    </div>
  );
}

export default EvaluationResult;