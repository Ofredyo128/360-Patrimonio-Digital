
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHeritageContext = async (itemName: string, lang: 'pt' | 'en') => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explique a importância histórica de ${itemName} em Angola. Responda em ${lang === 'pt' ? 'Português' : 'Inglês'}. Seja breve e cativante.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
