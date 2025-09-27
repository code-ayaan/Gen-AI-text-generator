import { config as configDotenv } from 'dotenv';
configDotenv();

import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const a4fApiKey = process.env.A4F_API_KEY;
const a4fBaseUrl = 'https://api.a4f.co/v1'; // Custom base URL for Imagen-3

const a4fClient = new OpenAI({
  apiKey: a4fApiKey,
  baseURL: a4fBaseUrl,
});

export async function generateImage(prompt) {
  const response = await a4fClient.images.generate({
    model: "provider-4/imagen-3",
    prompt,
    n: 1,
    size: "1024x1024"
  });
  return response.data[0].url;
}
