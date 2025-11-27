import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCFoQsYsOuqYAl1LIfOsbfUdLjWa51lGec");

export const generateFlashcards = async (topic, count = 5) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `Generate ${count} simple flashcards for "${topic}" in JSON:
[
  {"question": "?", "answer": "."}
]`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const clean = text.replace(/```(json)?|```/g, "").trim();

    return JSON.parse(clean);
  } catch (err) {
    console.error("Gemini Error:", err);
    throw err;
  }
};
