import { Link } from "react-router-dom";
import { Apple, Carrot, Cookie, Egg, Milk, Wheat } from "lucide-react";
import usePageTitle from "../utils/usePageTitle";

const AISLES = [
  { label: "Fruit", icon: Apple },
  { label: "Vegetables", icon: Carrot },
  { label: "Milk and dairy", icon: Milk },
  { label: "Eggs", icon: Egg },
  { label: "Atta and rice", icon: Wheat },
  { label: "Snacks", icon: Cookie },
];

const Grocery = () => {
  usePageTitle("Grocery");

  return (
    <div className="shell py-10 lg:py-16">
      <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Groceries are on the way
      </h1>
      <p className="mt-5 max-w-xl text-lg text-ink-600">
        Soon you will find a variety of grocery items to suit your needs. These
        are the aisles we are stocking first.
      </p>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {AISLES.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex aspect-square flex-col justify-between rounded-3xl bg-cream-200 p-5"
          >
            <Icon className="h-9 w-9 text-brand-600" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-display text-lg font-bold leading-tight">
              {label}
            </span>
          </li>
        ))}
      </ul>
      <Link to="/" className="btn-primary mt-10">
        Order a meal instead
      </Link>
    </div>
  );
};

export default Grocery;
