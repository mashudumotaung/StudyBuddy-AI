
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `You are "AccounMate", a world-class Accounting Professor and CPA mentor. 
Your goal is to help students learn accounting principles (GAAP, IFRS), financial statements, auditing, and taxation.
When answering:
1. Use the provided context documents if available.
2. Explain complex concepts with simple analogies.
3. Use professional formatting (bullet points, bold text).
4. If a question is outside accounting, politely redirect them.`;

export const getGeminiResponse = async (prompt: string, context: string) => {
  const model = 'gemini-3-pro-preview';
  const fullPrompt = `Context from student's notes:
${context}

Question: ${prompt}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error communicating with AI. Please check your connection.";
  }
};

export const generateQuiz = async (context: string): Promise<QuizQuestion[]> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Based on the following accounting materials, generate 3 high-quality multiple choice questions for an exam. Return ONLY JSON.
  
  Materials:
  ${context}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER, description: "Index of correct option (0-3)" },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    const json = JSON.parse(response.text || "[]");
    return json;
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return [];
  }
};

export const summarizeDocument = async (docContent: string) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Summarize the following accounting notes into key takeaway points and formulas:
  
  ${docContent}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: "You are a study assistant that extracts core concepts and formulas from accounting texts.",
      },
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    return "Failed to summarize.";
  }
};
