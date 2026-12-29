import { useContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Banknote, Check, LoaderCircle, Smartphone } from "lucide-react";
import {
  clearItem,
  getCartKey,
  selectBill,
  selectCartItems,
} from "../utils/cartSlice";
import { findRestaurant, getMinutes } from "../utils/restaurants";
import UserContext from "../utils/UserContext";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";
import { validateName, validatePhone } from "../utils/validators";
import BillSummary from "./BillSummary";
import EmptyState from "./EmptyState";
import FormField from "./FormField";

const PAYMENT_METHODS = [
  {
    id: "Cash on delivery",
    icon: Banknote,
    note: "Keep change handy for the rider",
  },
  {
    id: "UPI on delivery",
    icon: Smartphone,
    note: "Scan the rider's QR code at your door",
  },
];

const RULES = {
  name: validateName,
  phone: validatePhone,
  address: (value) =>
    value.trim().length < 5 ? "Enter your house number and street." : "",
  area: (value) => (value.trim() ? "" : "Enter your area or city."),
};

const OrderPlaced = ({ order }) => {
  const headingRef = useRef(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="shell py-14">
      <div className="panel mx-auto max-w-xl p-8 text-center sm:p-10">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-leaf text-white"
        >
          <Check className="h-10 w-10" strokeWidth={3} aria-hidden="true" />
        </motion.span>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-6 text-3xl font-extrabold focus-visible:ring-0 focus-visible:ring-offset-0"
        >
          Order placed, {order.name.split(" ")[0]}
        </h1>
        <p className="mt-2 text-ink-600">
          Arriving in about {order.minutes} minutes at {order.address}.
        </p>
        <dl className="mt-8 space-y-3 rounded-2xl bg-cream-100 p-5 text-left text-sm">
          {[
            ["Order number", order.id],
            ["Items", order.items.map((i) => `${i.quantity} × ${i.name}`).join(", ")],
            ["Payment", order.payment],
            ["Total", `₹${order.total}`],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6">
              <dt className="shrink-0 text-ink-600">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back to restaurants
          </Link>
          <Link to="/account" className="btn-outline">
            See your orders
          </Link>
        </div>
      </div>
    </div>
  );
};

const Checkout = () => {
  const items = useSelector(selectCartItems);
  const bill = useSelector(selectBill);
  const dispatch = useDispatch();
  const { user, deliveryLocation, saveOrder } = useContext(UserContext);
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].id);
  const [isPlacing, setIsPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const timerRef = useRef(null);
  const { formRef, field, handleSubmit } = useForm(
    {
      name: user?.name ?? "",
      phone: user?.phone ?? "",
      address: "",
      area: deliveryLocation,
      note: "",
    },
    RULES,
  );
  usePageTitle(placedOrder ? "Order placed" : "Checkout");
  useEffect(() => () => clearTimeout(timerRef.current), []);

  if (placedOrder) return <OrderPlaced order={placedOrder} />;

  if (!items.length) {
    return (
      <div className="shell py-16">
        <EmptyState
          as="h1"
          title="Nothing to check out yet"
          text="Add a few dishes to your cart first."
        >
          <Link to="/" className="btn-primary">
            Browse restaurants
          </Link>
        </EmptyState>
      </div>
    );
  }

  // Orders are simulated: saved on this device, with no payment taken.
  const placeOrder = (values) => {
    setIsPlacing(true);
    timerRef.current = setTimeout(() => {
      const order = {
        id: `FH${Date.now().toString().slice(-8)}`,
        placedAt: new Date().toISOString(),
        name: values.name.trim(),
        address: `${values.address.trim()}, ${values.area.trim()}`,
        note: values.note.trim(),
        payment,
        total: bill.total,
        minutes: Math.max(
          ...items.map(
            (item) => getMinutes(findRestaurant(item.restaurantId) ?? {}) || 30,
          ),
        ),
        items: items.map(({ name, quantity, price, restaurantName }) => ({
          name,
          quantity,
          price,
          restaurantName,
        })),
      };
      saveOrder(order);
      setPlacedOrder(order);
      dispatch(clearItem());
    }, 900);
  };

  return (
    <div className="shell py-10">
      <h1 className="text-4xl font-extrabold tracking-tight">Checkout</h1>
      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit(placeOrder)}
        className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_23rem]"
      >
        <div className="min-w-0 space-y-6">
          <section className="panel p-6 sm:p-8">
            <h2 className="text-xl font-bold">Where should we bring it?</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" autoComplete="name" {...field("name")} />
              <FormField
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                {...field("phone")}
              />
              <FormField
                label="House number and street"
                autoComplete="address-line1"
                {...field("address")}
              />
              <FormField
                label="Area or city"
                autoComplete="address-level2"
                {...field("area")}
              />
              <FormField
                label="Note for the rider (optional)"
                className="sm:col-span-2"
                {...field("note")}
              />
            </div>
          </section>

          <fieldset className="panel p-6 sm:p-8">
            <legend className="float-left font-display text-xl font-bold">
              How would you like to pay?
            </legend>
            <div className="clear-both grid gap-3 pt-5 sm:grid-cols-2">
              {PAYMENT_METHODS.map(({ id, icon: Icon, note }) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors focus-within:ring-4 focus-within:ring-brand-600/15 ${
                    payment === id
                      ? "border-brand-600 bg-brand-50"
                      : "border-ink/10 hover:border-ink/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={id}
                    checked={payment === id}
                    onChange={() => setPayment(id)}
                    className="sr-only"
                  />
                  <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{id}</span>
                    <span className="text-sm text-ink-600">{note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="panel p-6 lg:sticky lg:top-28">
          <h2 className="text-xl font-bold">Your order</h2>
          <ul className="my-5 space-y-2.5 border-b border-ink/10 pb-5 text-sm">
            {items.map((item) => (
              <li key={getCartKey(item)} className="flex justify-between gap-4">
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span className="tabular-nums">₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <BillSummary />
          <button
            type="submit"
            disabled={isPlacing}
            className="btn-primary mt-6 w-full !py-3.5 !text-base"
          >
            {isPlacing && (
              <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
            )}
            {isPlacing ? "Placing your order" : `Place order for ₹${bill.total}`}
          </button>
          <p className="mt-3 text-center text-sm text-ink-500">
            This is a demo store. No food is sent and no payment is taken.
          </p>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;
