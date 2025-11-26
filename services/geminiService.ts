import { GoogleGenAI, Type } from "@google/genai";
import { SurpriseMessage } from "../types";

export const generateMidnightMessage = async (name: string): Promise<SurpriseMessage> => {
  try {
    // API Key must be obtained exclusively from process.env.API_KEY
    const apiKey = process.env.API_KEY;

    // If no API key is found, fallback gracefully without crashing
    if (!apiKey) {
      console.warn("API Key not found in environment variables. Using fallback message.");
      throw new Error("API Key missing");
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Write a short, heartwarming, and poetic surprise midnight message for someone named "${name}". 
      It should celebrate the moment (could be a birthday or just a special new day). 
      The tone should be magical, appreciative, and sweet.
      Keep it relatively short (under 60 words).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A short, punchy 3-5 word headline." },
            body: { type: Type.STRING, description: "The poetic message." },
          },
          required: ["title", "body"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as SurpriseMessage;
    }
    
    throw new Error("No text returned from model");
  } catch (error) {
    console.error("Using fallback message due to error:", error);
    // Fallback message ensures the app always works even without API connection
    return {
      title: `Happy Surprise, ${name}!`,
      body: "The stars have aligned to wish you a wonderful moment. May this new day bring you endless joy and beautiful surprises."
    };
  }
};