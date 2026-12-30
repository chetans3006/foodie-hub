import { createApp } from "./app.js";
import { createGemini } from "./gemini.js";

const {
  GEMINI_API_KEY,
  GEMINI_MODEL,
  ALLOWED_ORIGINS = "http://localhost:1234",
  CHAT_DAILY_LIMIT,
  PORT = 3001,
} = process.env;

if (!GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not set. Chat will answer with a setup error.");
}

const app = createApp({
  generate: GEMINI_API_KEY
    ? createGemini({ apiKey: GEMINI_API_KEY, model: GEMINI_MODEL || undefined })
    : null,
  allowedOrigins: ALLOWED_ORIGINS.split(",").map((origin) => origin.trim()),
  perDay: Number(CHAT_DAILY_LIMIT) || undefined,
});

app.listen(PORT, () => console.log(`Chat server on http://localhost:${PORT}`));
