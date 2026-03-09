import api from "./axios";

export const evaluateAnswer = async (question, answer) => {
  try {
    const response = await api.post("/evaluate", {
      question,
      answer,
    });

    return response.data;
  } catch (error) {
    console.error("Evaluation API Error:", error);
    throw error;
  }
};