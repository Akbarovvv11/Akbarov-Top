
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedCode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateComponent = async (prompt: string): Promise<GeneratedCode> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Act as a senior React Native / Expo developer. Generate a high-quality, production-ready component based on this prompt: "${prompt}". 
    Use TypeScript, functional components, and Lucide Icons if needed. Use Tailwind CSS for styling via NativeWind if possible, or standard StyleSheet if more appropriate. 
    Explain the implementation briefly.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          filename: { type: Type.STRING },
          language: { type: Type.STRING },
          code: { type: Type.STRING },
          explanation: { type: Type.STRING }
        },
        required: ["filename", "language", "code", "explanation"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const getArchitectureAdvice = async (projectName: string, features: string[]): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Propose an Expo project architecture for a project named "${projectName}" with these features: ${features.join(", ")}. 
    Suggest folder structure (using Expo Router), state management libraries, and API handling strategy. Keep it concise and professional. Use Markdown for formatting.`,
  });

  return response.text || "Unable to generate advice at this time.";
};

export const debugCode = async (codeSnippet: string, errorMsg: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Debug this React Native code snippet:
    \`\`\`tsx
    ${codeSnippet}
    \`\`\`
    Error reported: "${errorMsg}"
    Provide the fixed code and a brief explanation of the fix.`,
  });

  return response.text || "Debug failed.";
};

export const generateAppIcon = async (projectName: string): Promise<string | null> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A professional, minimalist mobile app icon for an app named "${projectName}". 
          The design should be a centered abstract symbol or letter. 
          Square format, no background, solid color palette (vibrant blues and grays), clean lines, modern tech aesthetic. 
          High resolution, professional vector style.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
