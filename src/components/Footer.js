import { Link } from "react-router-dom";
import { FOOD_CATEGORIES } from "../utils/restaurants";
import useOnlineStatus from "../utils/useOnlineStatus";
import Logo from "./Logo";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Restaurants", to: "/" },
      { label: "Grocery", to: "/grocery" },
      { label: "Your cart", to: "/cart" },
      { label: "Your orders", to: "/account" },
    ],
  },
  {
    title: "Popular cuisines",
    links: FOOD_CATEGORIES.slice(0, 4).map(({ label }) => ({
      label,
      to: `/?category=${encodeURIComponent(label)}`,
    })),
  },
  {
    title: "Company",
    links: [
      { label: "About us", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Login", to: "/login" },
    ],
  },
];

const Footer = () => {
  const onlineStatus = useOnlineStatus();

  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-white/75">
            Dhaba curries, late-night pizza and everything in between, brought
            to your door.
          </p>
        </div>
        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="font-display font-bold">{title}</p>
            <ul className="mt-3 space-y-1">
              {links.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="inline-block py-1 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-wrap items-center justify-between gap-2 pb-24 pt-5 text-sm text-white/65 sm:pb-6">
          <p>© {new Date().getFullYear()} Foodie Hub. Built by Chetan Sharma.</p>
          <p className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${onlineStatus ? "bg-green-400" : "bg-red-400"}`}
            />
            {onlineStatus ? "You are online" : "You are offline"}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
