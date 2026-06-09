import { GoogleGenAI } from "@google/genai";
import client from "@/lib/db";

const ai = new GoogleGenAI({});

export default async function generateText(query) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `${query}
    provide short and crisp answer`,
    config: {
      temperature: 0.1,
    },
  });

  return response.text;
}
