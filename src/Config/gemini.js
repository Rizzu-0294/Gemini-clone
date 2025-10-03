const API_KEY = "AIzaSyAO8vM7KA-vE60x7ZK33rKj2JU-wt5VHkE"

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:API_KEY});

async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

export default main;
