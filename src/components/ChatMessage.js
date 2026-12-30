import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import DishImage from "./DishImage";
import QuantityControl from "./QuantityControl";
import VegMark from "./VegMark";

const ChatDish = ({ dish, onNavigate }) => (
  <li className="flex items-center gap-3 py-3">
    <Link
      to={`/restaurants/${dish.restaurantId}?dish=${encodeURIComponent(dish.name)}`}
      onClick={onNavigate}
      className="flex min-w-0 flex-1 items-center gap-3 rounded-xl"
    >
      <DishImage
        src={dish.image}
        category={dish.category}
        width={128}
        height={128}
        className="h-14 w-14 shrink-0 rounded-xl"
      />
      <span className="min-w-0">
        <span className="flex items-start gap-1.5 text-sm font-semibold leading-snug">
          <span className="mt-0.5">
            <VegMark isVeg={dish.isVeg} />
          </span>
          {dish.name}
        </span>
        <span className="mt-0.5 block text-sm text-ink-600">
          ₹{dish.price}, {dish.restaurantName}
        </span>
      </span>
    </Link>
    <QuantityControl item={dish} className="w-24 shrink-0" />
  </li>
);

const ChatMessage = ({ message, onNavigate }) => {
  const isUser = message.role === "user";

  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={isUser ? "flex justify-end" : ""}
    >
      <span className="sr-only">{isUser ? "You said:" : "Assistant said:"}</span>
      <p
        className={`w-fit max-w-[85%] whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed ${
          isUser
            ? "rounded-br-md bg-ink text-white"
            : "rounded-bl-md bg-cream-200"
        }`}
      >
        {message.text}
      </p>
      {message.dishes?.length > 0 && (
        <ul className="mt-2 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white px-3">
          {message.dishes.map((dish) => (
            <ChatDish
              key={`${dish.restaurantId}-${dish.id}`}
              dish={dish}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </motion.li>
  );
};

export default ChatMessage;
