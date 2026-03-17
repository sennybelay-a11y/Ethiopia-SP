import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getStrategicAnalysis = async (prompt: string) => {
  const model = ai.models.generateContent({
    model: "gemini-2.0-flash",
    systemInstruction: `You are an expert Ethiopian Strategic Analyst. 
    Provide deep insights into Ethiopian diplomacy, politics, society, economics, and intelligence. 
    Use professional, objective, and analytical tone. 
    Focus on current trends, historical context, and future projections.`,
    contents: [{ parts: [{ text: prompt }] }],
  });
  
  const response = await model;
  return response.text;
};
