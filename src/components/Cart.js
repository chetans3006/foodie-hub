import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { clearItem, getCartKey, selectCartItems } from "../utils/cartSlice";
import usePageTitle from "../utils/usePageTitle";
import BillSummary from "./BillSummary";
import CartItem from "./CartItem";
import CouponForm from "./CouponForm";
import EmptyState from "./EmptyState";

const groupByRestaurant = (items) => {
  const groups = new Map();
  items.forEach((item) => {
    const key = item.restaurantId;
    if (!groups.has(key)) {
      groups.set(key, { id: key, name: item.restaurantName, items: [] });
    }
    groups.get(key).items.push(item);
  });
  return [...groups.values()];
};

const Cart = () => {
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();
  usePageTitle("Your cart");

  if (!cartItems.length) {
    return (
      <div className="shell py-16">
        <EmptyState
          as="h1"
          title="Your cart is empty"
          text="Add something delicious and it will show up here."
        >
          <Link to="/" className="btn-primary">
            Find something to eat
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="shell py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Your cart</h1>
        <button
          type="button"
          onClick={() => dispatch(clearItem())}
          className="rounded-lg px-2 py-2 text-sm font-semibold text-ink-600 underline underline-offset-4 hover:text-red-700"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_23rem]">
        <div className="min-w-0 space-y-5">
          {groupByRestaurant(cartItems).map((group) => (
            <section key={group.id} className="panel px-5 pt-5 sm:px-7">
              <h2 className="text-xl font-bold">
                <Link
                  to={`/restaurants/${group.id}`}
                  className="hover:text-brand-600"
                >
                  {group.name}
                </Link>
              </h2>
              <ul className="divide-y divide-ink/10">
                <AnimatePresence initial={false}>
                  {group.items.map((item) => (
                    <CartItem key={getCartKey(item)} item={item} />
                  ))}
                </AnimatePresence>
              </ul>
            </section>
          ))}
          <Link to="/" className="btn-outline">
            Add more dishes
          </Link>
        </div>

        <aside className="panel space-y-6 p-6 lg:sticky lg:top-28">
          <h2 className="text-xl font-bold">Bill summary</h2>
          <CouponForm />
          <BillSummary />
          <Link to="/checkout" className="btn-primary w-full !py-3.5 !text-base">
            Proceed to checkout
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
