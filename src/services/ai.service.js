import axios from "axios";

export const askAI = async (question) => {
  if (typeof question !== "string") {
    throw new Error("Invalid AI input");
  }

  const prompt = `${question}
Answer in exactly one word only. Do not add punctuation or explanation.`;

  const response = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    },
    {
      params: {
        key: process.env.GEMINI_API_KEY
      },
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  const text =
    response.data.candidates[0].content.parts[0].text;

  // Extra safety (even if model misbehaves)
  return text.trim().split(/\s+/)[0];
};
