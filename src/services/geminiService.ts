import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface MedicineInfo {
  name: string;
  dosage: string;
  timing: string;
  purpose: string;
  sideEffects: string[];
}

export interface PrescriptionAnalysis {
  rawText: string;
  patientName?: string;
  date?: string;
  medicines: MedicineInfo[];
  conditionExplanation: string;
  simplifiedSummary: string;
  lifestyleAdvice: string[];
}

export const analyzePrescription = async (imageDataBase64: string): Promise<PrescriptionAnalysis> => {
  const model = "gemini-3-flash-preview";

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          {
            text: `Extract all medical information from this prescription image and simplify it for a layperson.
            
            Return the result in JSON format with the following structure:
            {
              "rawText": "The full transcribed text from the prescription",
              "patientName": "Extracted name if available",
              "date": "Extracted date if available",
              "medicines": [
                {
                  "name": "Standardized medicine name",
                  "dosage": "Clear dosage info e.g. 500mg",
                  "timing": "When to take it e.g. Twice a day after meals",
                  "purpose": "What this medicine does in simple words",
                  "sideEffects": ["Possible common side effects"]
                }
              ],
              "conditionExplanation": "Explain the symptoms or underlying condition mentioned in simple terms",
              "simplifiedSummary": "A friendly, easy-to-read summary of why these medicines were prescribed",
              "lifestyleAdvice": ["Recommendations for food, rest, or habits relevant to this prescription"]
            }
            
            Safety Warning: Include a disclaimer that this is an AI simplification and the user should always follow their doctor's actual advice.`
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageDataBase64.split(',')[1] || imageDataBase64
            }
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rawText: { type: Type.STRING },
          patientName: { type: Type.STRING },
          date: { type: Type.STRING },
          medicines: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                dosage: { type: Type.STRING },
                timing: { type: Type.STRING },
                purpose: { type: Type.STRING },
                sideEffects: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["name", "dosage", "timing", "purpose"]
            }
          },
          conditionExplanation: { type: Type.STRING },
          simplifiedSummary: { type: Type.STRING },
          lifestyleAdvice: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["rawText", "medicines", "conditionExplanation", "simplifiedSummary"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to analyze prescription. Gemini did not return a response.");
  }

  return JSON.parse(response.text.trim()) as PrescriptionAnalysis;
};

export const speakText = (text: string) => {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  synth.speak(utterance);
};
