import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables. AI features will be simulated or fail.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeReportRisk = async (description: string, type: string): Promise<{ riskLevel: string; analysis: string }> => {
  const client = getAiClient();
  
  // Simulation fallback if no key is present (for UI demo purposes)
  if (!client) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          riskLevel: "Medium",
          analysis: "Simulated AI Analysis: The report describes a standard incident. Requires manual verification of the location data."
        });
      }, 1500);
    });
  }

  try {
    const prompt = `
      You are an AI assistant for a safety dashboard. Analyze the following incident report.
      Incident Type: ${type}
      Description: "${description}"
      
      Provide a JSON response with:
      1. "riskLevel": One of "Low", "Medium", "High", "Critical".
      2. "analysis": A concise 2-sentence summary for a police dispatcher explaining why.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      riskLevel: "Unknown",
      analysis: "AI Analysis failed. Please review manually."
    };
  }
};
