import { useState } from "react";
import axios from "../../api/axios";

function EvaluationForm({ onResult }) {
  const [reference, setReference] = useState("");
  const [generated, setGenerated] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("/evaluate/", {
        reference: reference,
        generated: generated,
      });

      onResult(res.data);
    } catch {
      alert("Evaluation failed");
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-lg font-semibold mb-3">
        Evaluate Answer
      </h2>

      <textarea
        value={reference}
        onChange={(e) => setReference(e.target.value)}
        className="border p-2 w-full mb-3 h-24"
        placeholder="Enter the Reference (Ground Truth) Answer"
      />

      <textarea
        value={generated}
        onChange={(e) => setGenerated(e.target.value)}
        className="border p-2 w-full mb-3 h-24"
        placeholder="Enter the AI Generated Answer"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Evaluate
      </button>
    </div>
  );
}

export default EvaluationForm;