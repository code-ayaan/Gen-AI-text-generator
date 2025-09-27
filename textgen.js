import { config as configDotenv } from 'dotenv';
configDotenv();
import { GoogleGenAI } from "@google/genai";

// Setup Gemini API key from environment variables
const geminiApiKey = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: geminiApiKey });

export async function generateText(prompt) {
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey || geminiApiKey === 'AIzaSyABragW7JiLm1m0wXmSMcC2U-tqmbF1s3M') {
    // Mock response for testing without API key
    return `Mock generated text for prompt: "${prompt}". Please set a valid GEMINI_API_KEY in .env for real generation.`;
  }
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });
  console.log(response.text);
}
