import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

interface InitialIdeas {
  options: string[];
  criteria: string[];
}

export async function generateInitialIdeas(
  title: string,
  context: string,
): Promise<InitialIdeas> {

  const prompt = `
    You are an expert facilitator for worker cooperatives, specializing in collaborative decision-making.
    Your task is to generate a list of potential options and a detailed list of evaluation criteria for a complex decision.

    Based on the following information, please generate:
    1. A list of 3-5 potential solutions or options to be considered.
    2. A list of at least 10 distinct evaluation criteria. These criteria must be phrased as specific preferences, not general topics. For example, instead of "Financial Impact," use "Minimize upfront financial cost" or "Maximize long-term revenue." They should be concise (5-8 words max), clear, and cover diverse aspects (e.g., financial, social, operational, ethical, strategic).

    Decision: "${title}"
    Context: "${context || 'No additional context provided.'}"

    Return the result as a single JSON object.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            options: {
              type: Type.ARRAY,
              description: "A list of potential solutions or options for the decision.",
              items: { type: Type.STRING },
            },
            criteria: {
              type: Type.ARRAY,
              description: "A list of at least 10 detailed, preference-based evaluation criteria.",
              items: {
                type: Type.STRING,
              },
            },
          },
          required: ["options", "criteria"],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    if (result && Array.isArray(result.options) && Array.isArray(result.criteria)) {
      return result;
    } else {
      throw new Error("Invalid response format from Gemini API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate ideas from Gemini API.");
  }
}