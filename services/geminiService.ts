
import { GoogleGenAI, Type } from "@google/genai";
import { QuizSettings, Question } from "../types";

export const generateQuiz = async (settings: QuizSettings): Promise<Question[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate a high-quality trivia quiz with exactly ${settings.numQuestions} questions.
    Topic: ${settings.topic}
    Difficulty: ${settings.difficulty}
    Language: ${settings.language}
    
    CRITICAL RULES:
    1. Every question MUST have exactly 4 distinct options.
    2. All text (questions, options, and explanations) MUST be strictly in the requested language (${settings.language}).
    3. The correctAnswer MUST exactly match one of the strings in the options array.
    4. Provide a fascinating explanation for each answer.
    5. Return valid JSON following the schema precisely.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            text: { type: Type.STRING, description: "The quiz question text." },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "An array of exactly 4 strings representing multiple choice options." 
            },
            correctAnswer: { type: Type.STRING, description: "The correct string from the options array." },
            explanation: { type: Type.STRING, description: "Detailed context on the fact behind the question." }
          },
          required: ["id", "text", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  const text = response.text.trim();
  try {
    const questions: Question[] = JSON.parse(text);
    
    // Final check for structure sanity
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("Empty or invalid question set returned");
    }

    return questions;
  } catch (error) {
    console.error("Failed to parse AI response. Raw text:", text);
    throw new Error("The AI provided an invalid quiz format. Please try again with a different topic.");
  }
};
