import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import { buildInput, findDishByRef } from "./prompt.js";

const MAX_MESSAGE = 500;
const MAX_REPLY = 2000;
const MAX_HISTORY = 12;
const MAX_CART = 50;
const MAX_DISHES = 4;

const isMessage = (message) =>
  (message?.role === "user" || message?.role === "assistant") &&
  typeof message.text === "string" &&
  message.text.trim() !== "" &&
  message.text.length <= (message.role === "user" ? MAX_MESSAGE : MAX_REPLY);

const readRequest = (body) => {
  const messages = body?.messages;
  if (!Array.isArray(messages) || !messages.length || !messages.every(isMessage)) {
    return null;
  }
  if (messages.at(-1).role !== "user") return null;
  const cart = (Array.isArray(body.cart) ? body.cart : [])
    .slice(0, MAX_CART)
    .filter(
      (line) =>
        typeof line?.ref === "string" &&
        Number.isInteger(line.quantity) &&
        line.quantity > 0,
    );
  return { messages: messages.slice(-MAX_HISTORY), cart };
};

// Drops any dish the model made up.
const readAnswer = (text) => {
  const { reply, dishes } = JSON.parse(text);
  if (typeof reply !== "string" || !reply.trim()) throw new Error("Empty reply");
  const refs = Array.isArray(dishes) ? [...new Set(dishes)] : [];
  return {
    reply: reply.trim().slice(0, MAX_REPLY),
    dishes: refs.filter(findDishByRef).slice(0, MAX_DISHES),
  };
};

const limiter = (options) =>
  rateLimit({
    standardHeaders: true,
    legacyHeaders: false,
    ...options,
  });

// `generate` is null when no API key is set.
export const createApp = ({
  generate,
  allowedOrigins = [],
  perMinute = 10,
  perDay = 500,
}) => {
  const app = express();
  app.disable("x-powered-by");
  // Hosts put one proxy in front, and rate limits need the visitor's address.
  app.set("trust proxy", 1);
  app.use(cors({ origin: allowedOrigins }));

  app.get("/api/health", (req, res) =>
    res.json({ ok: true, chat: Boolean(generate) }),
  );

  app.post(
    "/api/chat",
    limiter({
      windowMs: 60_000,
      limit: perMinute,
      message: { error: "You are sending messages quickly. Try again in a minute." },
    }),
    express.json({ limit: "40kb" }),
    (req, res, next) => {
      req.chat = readRequest(req.body);
      if (!req.chat) {
        return res.status(400).json({ error: "That message could not be read." });
      }
      if (!generate) {
        return res.status(503).json({ error: "The assistant is not set up yet." });
      }
      return next();
    },
    limiter({
      windowMs: 24 * 60 * 60_000,
      limit: perDay,
      keyGenerator: () => "everyone",
      message: { error: "The assistant has reached its limit for today." },
    }),
    async (req, res) => {
      try {
        const text = await generate(buildInput(req.chat.messages, req.chat.cart));
        res.json(readAnswer(text));
      } catch (error) {
        const status = error?.statusCode ?? error?.status;
        // The useful part of a Gemini API error is in its body.
        console.error(
          "Gemini request failed:",
          String(error?.body || error?.message).slice(0, 500),
        );
        if (status === 429) {
          res.status(503).json({ error: "The assistant is busy. Try again shortly." });
        } else {
          res.status(502).json({ error: "The assistant could not answer. Try again." });
        }
      }
    },
  );

  // Bad JSON or an oversized body.
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    return res
      .status(error.status ?? 500)
      .json({ error: "That message could not be read." });
  });

  return app;
};
