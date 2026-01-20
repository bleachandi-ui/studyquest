import { GoogleGenAI, Type } from "@google/genai";
import { QuizData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateQuiz = async (topic: string): Promise<QuizData> => {
  try {
    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
      model,
      contents: `Create a short multiple-choice quiz about ${topic}. Return 3 questions.`,
      config: {
        systemInstruction: "You are a helpful tutor designed to test knowledge for students. Keep questions concise and suitable for a general audience.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctAnswerIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING }
                },
                required: ["question", "options", "correctAnswerIndex", "explanation"]
              }
            }
          },
          required: ["title", "questions"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as QuizData;
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Failed to generate quiz:", error);
    // Fallback data in case of API failure or missing key
    return {
      title: `${topic} (Offline Mode)`,
      questions: [
        {
          question: "Which of the following is a primary color?",
          options: ["Green", "Blue", "Purple", "Orange"],
          correctAnswerIndex: 1,
          explanation: "Blue is a primary color, along with Red and Yellow."
        },
        {
          question: "What is 12 * 12?",
          options: ["122", "144", "124", "148"],
          correctAnswerIndex: 1,
          explanation: "12 times 12 equals 144."
        },
        {
          question: "What is the capital of France?",
          options: ["Berlin", "Madrid", "Rome", "Paris"],
          correctAnswerIndex: 3,
          explanation: "Paris is the capital of France."
        }
      ]
    };
  }
};
