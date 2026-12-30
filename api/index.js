// Runs the chat server as a Vercel function. vercel.json sends /api/* here.
import { createAppFromEnv } from "../server/fromEnv.js";

export default createAppFromEnv();
