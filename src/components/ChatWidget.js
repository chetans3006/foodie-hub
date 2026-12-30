import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, RotateCcw, SendHorizontal, X } from "lucide-react";
import { selectBill, selectCartCount } from "../utils/cartSlice";
import useChat from "../utils/useChat";
import ChatMessage from "./ChatMessage";
import { SmileMark } from "./Logo";

const MAX_LENGTH = 500;
const STARTERS = [
  "Veg dinner for two under ₹500",
  "Something spicy that arrives fast",
  "Which coupon saves me the most?",
];

const iconButton =
  "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-cream-200";

const TypingDots = () => (
  <li className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-cream-200 px-4 py-4">
    <span className="sr-only">Assistant is typing</span>
    {[0, 1, 2].map((dot) => (
      <motion.span
        key={dot}
        animate={{ opacity: [0.25, 1, 0.25] }}
        transition={{ duration: 1.1, repeat: Infinity, delay: dot * 0.18 }}
        className="h-2 w-2 rounded-full bg-ink-600"
      />
    ))}
  </li>
);

const ChatPanel = ({ chat, onClose }) => {
  const { messages, isWaiting, error, send, retry, reset } = chat;
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const cartCount = useSelector(selectCartCount);
  const { subtotal } = useSelector(selectBill);

  useEffect(() => inputRef.current?.focus(), []);

  // On the document, because focus leaves the panel when an Add button is
  // swapped for a stepper.
  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isWaiting, error]);

  // The panel covers the page on phones, so step aside when a link is followed.
  const handleNavigate = () => {
    if (!window.matchMedia("(min-width: 640px)").matches) onClose();
  };

  const submit = (text) => {
    const message = text.trim();
    if (!message || isWaiting) return;
    setDraft("");
    send(message);
    inputRef.current?.focus();
  };

  const handleReset = () => {
    reset();
    inputRef.current?.focus();
  };

  return (
    <motion.section
      role="dialog"
      aria-label="Food assistant"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed inset-0 z-[55] flex h-[100dvh] flex-col bg-cream-50 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(40rem,calc(100dvh-7.5rem))] sm:w-[25rem] sm:overflow-hidden sm:rounded-3xl sm:border sm:border-ink/10 sm:shadow-lift"
    >
      <header className="flex items-center gap-3 border-b border-ink/10 py-3 pl-4 pr-2">
        <SmileMark className="h-9 w-9 shrink-0" />
        <h2 className="flex-1 text-lg font-bold">Food assistant</h2>
        {messages.length > 0 && (
          <button
            type="button"
            aria-label="Start a new chat"
            onClick={handleReset}
            className={iconButton}
          >
            <RotateCcw className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          aria-label="Close chat"
          onClick={onClose}
          className={iconButton}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div
        ref={listRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5"
      >
        {!messages.length && (
          <div>
            <p className="font-display text-2xl font-bold leading-tight">
              What do you feel like eating?
            </p>
            <p className="mt-2 text-ink-600">
              Tell me your budget, your taste or how many people you are feeding.
            </p>
            <ul className="mt-5 space-y-2">
              {STARTERS.map((starter) => (
                <li key={starter}>
                  <button
                    type="button"
                    onClick={() => submit(starter)}
                    className="w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-left text-sm font-semibold transition-colors hover:border-brand-600 hover:text-brand-600"
                  >
                    {starter}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <ul role="log" aria-label="Conversation" className="space-y-4">
          {messages.map((message, index) => (
            <ChatMessage key={index} message={message} onNavigate={handleNavigate} />
          ))}
          {isWaiting && <TypingDots />}
        </ul>
        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-red-700/30 bg-white px-4 py-3 text-sm"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={retry}
              className="shrink-0 py-1 font-semibold text-brand-600 underline underline-offset-4"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {cartCount > 0 && (
        <Link
          to="/cart"
          onClick={handleNavigate}
          className="flex items-center justify-between gap-3 bg-brand-50 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-100"
        >
          <span className="tabular-nums">
            {cartCount} {cartCount === 1 ? "item" : "items"}, ₹{subtotal}
          </span>
          <span className="flex items-center gap-1.5">
            View cart
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(draft);
        }}
        className="border-t border-ink/10 bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
      >
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            aria-label="Message"
            placeholder="Ask about food or offers"
            autoComplete="off"
            enterKeyHint="send"
            maxLength={MAX_LENGTH}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="field !rounded-full"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!draft.trim() || isWaiting}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SendHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-ink-500">
          Answers come from Google Gemini and can be wrong. Do not share private
          details.
        </p>
      </form>
    </motion.section>
  );
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chat = useChat();
  const { pathname } = useLocation();
  const cartCount = useSelector(selectCartCount);
  const launcherRef = useRef(null);
  const wasOpen = useRef(false);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (wasOpen.current && !isOpen) launcherRef.current?.focus({ preventScroll: true });
    wasOpen.current = isOpen;
  }, [isOpen]);

  // Keep the last step of an order free of distractions.
  if (pathname === "/checkout") return null;

  // CartBar sits along the bottom on these pages.
  const hasCartBar =
    cartCount > 0 && (pathname === "/" || pathname.startsWith("/restaurants/"));

  return (
    <>
      {!isOpen && (
        <button
          ref={launcherRef}
          type="button"
          aria-label="Open food assistant"
          onClick={() => setIsOpen(true)}
          className={`fixed right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-lift transition-[bottom,background-color] duration-200 hover:bg-ink-800 sm:right-6 lg:bottom-6 ${
            hasCartBar ? "bottom-24" : "bottom-4"
          }`}
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </button>
      )}
      <AnimatePresence>
        {isOpen && <ChatPanel chat={chat} onClose={close} />}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
