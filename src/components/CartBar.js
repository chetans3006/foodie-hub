import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { selectBill, selectCartCount } from "../utils/cartSlice";

// Shortcut to the cart while browsing food.
const CartBar = () => {
  const { pathname } = useLocation();
  const count = useSelector(selectCartCount);
  const { subtotal } = useSelector(selectBill);
  const isBrowsing = pathname === "/" || pathname.startsWith("/restaurants/");

  return (
    <AnimatePresence>
      {count > 0 && isBrowsing && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-4"
        >
          <Link
            to="/cart"
            className="pointer-events-auto mx-auto flex max-w-lg items-center justify-between rounded-2xl bg-brand-600 px-5 py-3.5 text-white shadow-lift transition-colors hover:bg-brand-700"
          >
            <span className="font-semibold tabular-nums">
              {count} {count === 1 ? "item" : "items"}
              <span className="ml-3 font-normal">₹{subtotal} before taxes</span>
            </span>
            <span className="flex items-center gap-1.5 font-bold">
              View cart
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartBar;
