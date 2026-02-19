import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { getSettings } from "./storage";

const getClient = () => {
  const apiKey = getSettings().apiKey;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const generateCreativeIdea = async (topic: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "API Key missing. Please go to Settings to configure your secure key.";
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a creative, viral YouTube video idea about "${topic || 'technology'}". 
      Keep it under 30 words. Make it punchy and intriguing.`,
    });
    return response.text || "Failed to generate idea.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error contacting Neural Engine. Check your API Key.";
  }
};

export const generateStrategy = async (niche: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "API Key missing. Configure in Settings.";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the YouTube niche "${niche}". Identify one specific "content gap" that competitors are missing. 
      Format as a single sentence advice starting with "Your rivals are missing...".`,
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Neural Engine offline.";
  }
};