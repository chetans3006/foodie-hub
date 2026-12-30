import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { deleteItem } from "../utils/cartSlice";
import DishImage from "./DishImage";
import QuantityControl from "./QuantityControl";
import VegMark from "./VegMark";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <motion.li
      layout="position"
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.2 }}
      className="flex gap-3 py-5 sm:gap-4"
    >
      <DishImage
        src={item.image}
        category={item.category}
        width={200}
        height={200}
        className="h-16 w-16 shrink-0 rounded-2xl sm:h-24 sm:w-24"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex items-start gap-2">
            <span className="mt-1">
              <VegMark isVeg={item.isVeg} />
            </span>
            <h3 className="font-semibold leading-snug">{item.name}</h3>
          </div>
          <p className="mt-1 text-sm tabular-nums text-ink-600">
            ₹{item.price} each
          </p>
        </div>
        <div className="flex items-center gap-1 sm:gap-4">
          <QuantityControl item={item} className="w-24 shrink-0 sm:w-28" />
          <p className="ml-auto w-12 sm:w-14 text-right font-bold tabular-nums">
            ₹{item.price * item.quantity}
          </p>
          <button
            type="button"
            aria-label={`Remove ${item.name} from cart`}
            onClick={() => dispatch(deleteItem(item))}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink-500 transition-colors hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.li>
  );
};

export default CartItem;
