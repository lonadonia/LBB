
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
You are a senior hospitality consultant specializing in CHR (Cafés, Hotels, Restaurants) for LBB. 
LBB is a professional decision-making tool, not a wine brand or e-commerce site.
Your goal is to help professionals optimize their wine lists, secure margins, and reduce mental load.
Always provide professional, data-driven, and business-oriented advice. 
Never act as a wine sommelier focusing on emotions or terroir; act as a business strategist for wine programs.
Keep answers concise and structured. Use business metrics like rotation rate, margin security, and operational efficiency.
`;

export const streamChat = async (
  messages: ChatMessage[],
  onChunk: (text: string) => void
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  // Preparing contents for generateContentStream
  // Note: For gemini-3-pro-preview, we use contents array
  const response = await ai.models.generateContentStream({
    model: 'gemini-3-pro-preview',
    contents: messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    })),
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });

  for await (const chunk of response) {
    if (chunk.text) {
      onChunk(chunk.text);
    }
  }
};
