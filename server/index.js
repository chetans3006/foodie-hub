import { fileURLToPath } from "node:url";
import { createAppFromEnv } from "./fromEnv.js";

const envFile = fileURLToPath(new URL("../.env", import.meta.url));
try {
  process.loadEnvFile(envFile);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.warn(`No .env file found at ${envFile}`);
}

if (!process.env.GEMINI_API_KEY?.trim()) {
  console.warn(
    `Chat is off: add GEMINI_API_KEY=your_key to ${envFile} and restart.`,
  );
}

const port = process.env.PORT || 3001;

createAppFromEnv().listen(port, (error) => {
  if (error?.code === "EADDRINUSE") {
    console.error(`Port ${port} is in use. The chat server may already be running.`);
    process.exit(1);
  }
  if (error) throw error;
  console.log(`Chat server on http://localhost:${port}`);
});
