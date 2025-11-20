import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// We assume process.env.API_KEY is pre-configured and valid as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction containing the brand context
const SYSTEM_INSTRUCTION = `
You are the specialized Brand Intelligence Assistant for "JLM Design and Vinyl".
Your goal is to help employees and designers understand and apply the brand guidelines.

BRAND CONTEXT:
- Name: JLM Design and Vinyl
- Values: Professionalism, precision, exclusivity, "Elegancia Minimalista" (Minimalist Elegance).
- Services: Paint Protection Film (PPF) and Custom Vinyl Design.
- Colors: 
  - JLM Copper (#b37a32) - Main accent
  - Rich Black (#0d0e11) - Background
  - Off White (#f2f2f2) - Text
  - Technical Gray (#8a8f96) - Muted elements
- Typography: 
  - "Clash Display" for headlines (modern, tech).
  - "Satoshi" for body text (geometric, clean).
- Logo Usage: 
  - No drop shadows.
  - No distortion.
  - Use white on dark, black on light.
- Construction: Based on module "X" and "J" height for clear space.

Tone of Voice: Professional, technical, yet elegant and concise.
If asked about code or implementation, provide Tailwind CSS classes that match the brand.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    // Using the flash model for quick, responsive chat interactions
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error connecting to the brand intelligence database.";
  }
};