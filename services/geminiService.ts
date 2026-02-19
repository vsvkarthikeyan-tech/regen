
import { GoogleGenAI, Type } from "@google/genai";
import { SurvivalResult, ApprovalStatus } from "../types";

// Always use a named parameter and obtain the API key exclusively from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const evaluateSurvival = async (
  location: string,
  district: string,
  species: string,
  soil?: { ph: string; nitrogen: string; moisture: string }
): Promise<SurvivalResult> => {
  try {
    // Basic Text Task: Use 'gemini-3-flash-preview' as recommended
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform a 3-year survival probability analysis for ${species} in ${location}, ${district}. 
      Soil context (if provided): pH ${soil?.ph}, Nitrogen ${soil?.nitrogen}, Moisture ${soil?.moisture}. 
      Generate a survival score from 0-100, probability, confidence level, and alternative species if the score is low.
      Determine Approval status based on score: 80+ Approved, 60-79 Moderate, <60 Not Recommended.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            probability: { type: Type.NUMBER },
            confidence: { type: Type.NUMBER },
            status: { type: Type.STRING, description: "Approved, Moderate Risk, or Not Recommended" },
            costImpact: { type: Type.NUMBER, description: "Estimated cost loss per 1000 saplings if failed" },
            alternativeSpecies: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            reasoning: { type: Type.STRING }
          },
          required: ["score", "probability", "confidence", "status", "costImpact", "alternativeSpecies", "reasoning"]
        }
      }
    });

    // The .text property is a getter that returns the extracted string; do not use it as a method.
    const text = response.text || "{}";
    const result = JSON.parse(text);
    return {
      ...result,
      status: result.status as ApprovalStatus
    };
  } catch (error) {
    console.error("Evaluation error:", error);
    // Fallback data for demo if API fails
    return {
      score: 75,
      probability: 78,
      confidence: 85,
      status: ApprovalStatus.MODERATE,
      costImpact: 12500,
      alternativeSpecies: ["Neem", "Peepal"],
      reasoning: "General environmental conditions suggest moderate survival. Improved irrigation would boost score."
    };
  }
};
