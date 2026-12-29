import { useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";
import { useToast } from "../utils/ToastContext";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";
import { validateName, validatePhone } from "../utils/validators";
import EmptyState from "./EmptyState";
import FormField from "./FormField";

const PROFILE_RULES = {
  name: validateName,
  phone: (value) => (value ? validatePhone(value) : ""),
};

const ProfileForm = ({ user, updateProfile }) => {
  const showToast = useToast();
  const { formRef, field, handleSubmit } = useForm(
    { name: user.name, phone: user.phone ?? "" },
    PROFILE_RULES,
  );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit(({ name, phone }) => {
        updateProfile({ name: name.trim(), phone });
        showToast("Profile saved");
      })}
      className="panel space-y-4 p-6 lg:sticky lg:top-28"
    >
      <div className="border-b border-ink/10 pb-5">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ink font-display text-2xl font-bold text-white">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <p className="mt-3 truncate font-display text-xl font-bold">{user.name}</p>
        <p className="truncate text-sm text-ink-600">{user.email}</p>
      </div>
      <FormField label="Full name" autoComplete="name" {...field("name")} />
      <FormField
        label="Mobile number"
        type="tel"
        inputMode="numeric"
        maxLength={10}
        autoComplete="tel-national"
        {...field("phone")}
      />
      <button type="submit" className="btn-dark w-full">
        Save profile
      </button>
    </form>
  );
};

const OrderCard = ({ order }) => (
  <article className="panel p-6">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="text-lg font-bold">
        {[...new Set(order.items.map((item) => item.restaurantName))].join(", ")}
      </h3>
      <p className="font-bold tabular-nums">₹{order.total}</p>
    </div>
    <p className="mt-1 text-sm text-ink-600">
      {order.items.map((item) => `${item.quantity} × ${item.name}`).join(", ")}
    </p>
    <p className="mt-4 border-t border-ink/10 pt-4 text-sm text-ink-500">
      Order {order.id}, placed{" "}
      {new Date(order.placedAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })}
    </p>
  </article>
);

const Account = () => {
  const { user, updateProfile, orders } = useContext(UserContext);
  usePageTitle("Profile and orders");

  return (
    <div className="shell py-10">
      <h1 className="text-4xl font-extrabold tracking-tight">
        {user ? "Profile and orders" : "Your orders"}
      </h1>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[20rem_1fr]">
        {user ? (
          <ProfileForm key={user.email} user={user} updateProfile={updateProfile} />
        ) : (
          <div className="panel p-6">
            <h2 className="text-xl font-bold">You are browsing as a guest</h2>
            <p className="mt-2 text-ink-600">
              Log in to save your details and keep orders under your name.
            </p>
            <Link
              to="/login"
              state={{ from: "/account" }}
              className="btn-dark mt-5"
            >
              Login
            </Link>
          </div>
        )}
        <section aria-label="Past orders" className="min-w-0 space-y-4">
          {orders.length ? (
            orders.map((order) => <OrderCard key={order.id} order={order} />)
          ) : (
            <EmptyState
              title="No orders yet"
              text="When you place an order, you will find it here."
            >
              <Link to="/" className="btn-primary">
                Browse restaurants
              </Link>
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
};

export default Account;
