import { createApp } from "./app.js";
import { createGemini } from "./gemini.js";

// Builds the chat app from environment variables. Shared by the local server
// and the Vercel function.
export const createAppFromEnv = (env = process.env) => {
  const apiKey = env.GEMINI_API_KEY?.trim();

  return createApp({
    generate: apiKey
      ? createGemini({ apiKey, model: env.GEMINI_MODEL?.trim() || undefined })
      : null,
    allowedOrigins: (env.ALLOWED_ORIGINS || "http://localhost:1234")
      .split(",")
      .map((origin) => origin.trim()),
    perDay: Number(env.CHAT_DAILY_LIMIT) || undefined,
  });
};
