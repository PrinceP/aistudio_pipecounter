
import { GoogleGenAI, Type } from "@google/genai";
import { PipeCoordinate } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// We define the schema for the output we want from Gemini
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    pipes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          x: { type: Type.NUMBER, description: "Horizontal center position ratio (0.0 to 1.0) from left" },
          y: { type: Type.NUMBER, description: "Vertical center position ratio (0.0 to 1.0) from top" },
        },
        required: ["x", "y"],
      },
    },
    count: { type: Type.INTEGER, description: "Total number of pipes detected" },
  },
  required: ["pipes", "count"],
};

export const detectPipes = async (base64Image: string): Promise<{ pipes: PipeCoordinate[], count: number }> => {
  try {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpg|jpeg);base64,/, "");

    const response = await ai.models.generateContent({
      // Fix: Use 'gemini-3-pro-preview' for complex visual reasoning tasks like object counting and coordinate detection
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: "Detect the circular cross-sections of all pipes visible in this image. For each pipe, provide the center coordinate (x, y) as a normalized ratio (0.0-1.0). Be precise and catch every pipe in the stack.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are an expert industrial visual inspection AI. Your task is to count pipes in storage stacks, on trucks, or at construction sites. Focus on the circular ends of the pipes. Ignore debris or other circular objects that are not pipes.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    const data = JSON.parse(text);
    
    // map to our internal type with IDs
    const pipes: PipeCoordinate[] = (data.pipes || []).map((p: any) => ({
      x: p.x,
      y: p.y,
      id: crypto.randomUUID()
    }));

    return {
      pipes,
      count: data.count || pipes.length
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Return empty fallback on error to not crash app
    return { pipes: [], count: 0 };
  }
};
