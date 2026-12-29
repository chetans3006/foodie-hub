import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { addItem, removeItem, selectQuantity } from "../utils/cartSlice";

// "Add" until the dish is in the cart, then a stepper.
const QuantityControl = ({ item, className = "w-28" }) => {
  const dispatch = useDispatch();
  const quantity = useSelector(selectQuantity(item));

  if (!quantity) {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        onClick={() => dispatch(addItem(item))}
        aria-label={`Add ${item.name} to cart`}
        className={`inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-brand-600/40 bg-white text-sm font-bold text-brand-600 shadow-card transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white ${className}`}
      >
        Add
        <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </motion.button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Quantity of ${item.name}`}
      className={`inline-flex h-10 items-center justify-between overflow-hidden rounded-xl bg-brand-600 text-white shadow-card ${className}`}
    >
      <button
        type="button"
        onClick={() => dispatch(removeItem(item))}
        aria-label={`Remove one ${item.name}`}
        className="grid h-full w-9 place-items-center transition-colors hover:bg-brand-700"
      >
        <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </button>
      <span className="relative text-sm font-bold tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={quantity}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-block"
          >
            {quantity}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={() => dispatch(addItem(item))}
        aria-label={`Add one more ${item.name}`}
        className="grid h-full w-9 place-items-center transition-colors hover:bg-brand-700"
      >
        <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
};

export default QuantityControl;
