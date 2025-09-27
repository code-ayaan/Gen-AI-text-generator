// Example using Gemini for multimodal analysis (image + text prompt)
import { config as configDotenv } from 'dotenv';
configDotenv();
import { GoogleGenAI } from "@google/genai";
import fs from "fs"; // For file uploads if needed

const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: geminiApiKey });

export async function analyzeImage(imagePath, prompt = "Describe this image.") {
  const imageData = fs.readFileSync(imagePath);
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: [
      prompt,
      {
        data: imageData,
        mimeType: "image/png" // or the relevant format
      }
    ]
  });
  return response.text;
}
