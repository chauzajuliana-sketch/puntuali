import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getStudyTips = async (subjectName: string, topic: string): Promise<string> => {
  if (!API_KEY) {
    return "Clave de API no configurada. Por favor, contacta a soporte.";
  }

  try {
    const prompt = `Actúa como un tutor académico experto. Proporciona de 3 a 5 consejos de estudio concisos y prácticos para el tema "${topic}" en la materia "${subjectName}". Formatea la respuesta como una lista simple.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching study tips from Gemini:", error);
    return "Lo siento, no pude generar consejos de estudio en este momento. Por favor, inténtalo de nuevo más tarde.";
  }
};