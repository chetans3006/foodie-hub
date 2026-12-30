import { GoogleGenAI } from "@google/genai";
import { RESPONSE_SCHEMA, SYSTEM_INSTRUCTION } from "./prompt.js";

const DEFAULT_MODEL = "gemini-3.8-flash";

// Returns a function that sends one prompt to Gemini and resolves to its raw JSON text.
export const createGemini = ({ apiKey, model = DEFAULT_MODEL }) => {
  const ai = new GoogleGenAI({ apiKey });

  return async (input) => {
    const interaction = await ai.interactions.create(
      {
        model,
        system_instruction: SYSTEM_INSTRUCTION,
        input,
        store: false,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: RESPONSE_SCHEMA,
        },
      },
      { timeout: 25_000, maxRetries: 1 },
    );
    return interaction.output_text;
  };
};
