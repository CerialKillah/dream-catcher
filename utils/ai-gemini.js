import { GoogleGenAI } from "@google/genai";

// Call Gemini API for dream interpretation
export async function getDreamInterpretation(dreamText) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Server misconfigured: GEMINI_API_KEY is missing");
  }

  // 1. Initialize the new client with an options object
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  try {
    // 2. Call generateContent on ai.models and pass a single configuration object
    const response = await ai.models.generateContent({
      model: model,
      contents: `Dream: ${dreamText}`,
      config: {
        // systemInstruction moves here, inside the config object
        systemInstruction:
          "You are a thoughtful dream interpreter. Be insightful but gentle, and consider common dream symbolism. Keep your interpretation to 2-3 paragraphs.",
      },
    });

    // 3. text is now a property, not a method, so you don't use ()
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error(`API error: ${error.message}`);
  }
}
