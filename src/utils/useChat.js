import { useCallback, useEffect, useRef, useState } from "react";
import { useStore } from "react-redux";
import { getCartKey, selectCartItems } from "./cartSlice";
import { allDishes } from "./restaurants";

const API_URL = `${process.env.CHAT_API_URL || ""}/api/chat`;
const TIMEOUT = 60_000;
const HISTORY = 12;
const FALLBACK_ERROR = "The assistant is unavailable right now. Try again.";

const dishesByKey = new Map(allDishes.map((dish) => [getCartKey(dish), dish]));

const requestReply = async (messages, cartItems, signal) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      messages: messages.slice(-HISTORY).map(({ role, text }) => ({ role, text })),
      cart: cartItems.map((item) => ({
        ref: getCartKey(item),
        quantity: item.quantity,
      })),
    }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.reply) {
    throw new Error(data?.error || FALLBACK_ERROR);
  }
  return {
    role: "assistant",
    text: data.reply,
    dishes: (data.dishes ?? []).map((ref) => dishesByKey.get(ref)).filter(Boolean),
  };
};

const useChat = () => {
  const store = useStore();
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const requestRef = useRef(null);

  useEffect(() => () => requestRef.current?.abort(), []);

  const ask = useCallback(
    async (conversation) => {
      const controller = new AbortController();
      requestRef.current = controller;
      const timer = setTimeout(() => controller.abort(), TIMEOUT);
      setMessages(conversation);
      setStatus("waiting");
      setError(null);
      try {
        const reply = await requestReply(
          conversation,
          selectCartItems(store.getState()),
          controller.signal,
        );
        if (requestRef.current !== controller) return;
        setMessages([...conversation, reply]);
      } catch (failure) {
        if (requestRef.current !== controller) return;
        // Network and abort errors carry browser wording, so use our own.
        setError(failure.constructor === Error ? failure.message : FALLBACK_ERROR);
      } finally {
        clearTimeout(timer);
        if (requestRef.current === controller) setStatus("idle");
      }
    },
    [store],
  );

  const send = (text) => ask([...messages, { role: "user", text }]);
  const retry = () => ask(messages);
  const reset = () => {
    requestRef.current?.abort();
    requestRef.current = null;
    setMessages([]);
    setStatus("idle");
    setError(null);
  };

  return { messages, isWaiting: status === "waiting", error, send, retry, reset };
};

export default useChat;
