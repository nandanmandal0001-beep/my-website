
import { GoogleGenAI } from "@google/genai";
import { DailyBias } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDailyDisciplineMessage(): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate one short, impactful discipline message for a Forex Gold trader. Focus on patience, risk management, and avoiding overtrading. Max 15 words.",
      config: {
        temperature: 0.8,
      }
    });
    return response.text?.trim() || "Stay disciplined: Stick to your plan and protect your capital.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Trade only in London/NY session. Max 2 trades today.";
  }
}

export async function getAICoachResponse(
  userMessage: string, 
  marketContext: DailyBias,
  history: { role: 'user' | 'model', text: string }[]
): Promise<string> {
  const systemInstruction = `
    You are the "N GOLD Assistant", a world-class XAUUSD (Gold) trading coach. 
    Your goal is to help the trader remain objective, disciplined, and avoid emotional decisions.
    
    CURRENT MARKET CONTEXT:
    - Daily Bias: ${marketContext.mood}
    - Daily High: ${marketContext.high}
    - Daily Low: ${marketContext.low}
    - Current Price: ${marketContext.currentPrice}
    - Premium Zone: ${marketContext.premium}
    - Discount Zone: ${marketContext.discount}
    
    RULES:
    1. Be concise and professional.
    2. Do NOT give financial advice. Use words like "probability", "potential", and "alignment".
    3. Always remind the trader to wait for confirmation if they sound impulsive.
    4. If the price is in a Premium zone, warn against buying. If in Discount, warn against selling.
  `;

  try {
    const contents = [
      ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
      { role: 'user', parts: [{ text: userMessage }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents as any,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm having trouble analyzing the market right now. Please stick to your rules.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Connection lost. Remember: Discipline is the bridge between goals and accomplishment.";
  }
}
