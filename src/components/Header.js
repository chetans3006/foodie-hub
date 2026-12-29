import { useCallback, useContext, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import {
  LogOut,
  Menu,
  ReceiptText,
  Search,
  ShoppingBag,
  UserRound,
  WifiOff,
  X,
} from "lucide-react";
import UserContext from "../utils/UserContext";
import { useToast } from "../utils/ToastContext";
import { selectCartCount } from "../utils/cartSlice";
import useDismiss from "../utils/useDismiss";
import useOnlineStatus from "../utils/useOnlineStatus";
import LocationSelector from "./LocationSelector";
import Logo from "./Logo";
import Popover from "./Popover";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/grocery", label: "Grocery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const iconButton =
  "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-cream-200";

const AccountMenu = ({ user, onLogOut }) => {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const ref = useDismiss(isOpen, close);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`Account menu for ${user.name}`}
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-cream-200 xl:pr-3"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display font-bold text-white">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span className="hidden max-w-[8rem] truncate text-sm font-semibold xl:block">
          {user.name}
        </span>
      </button>
      <Popover isOpen={isOpen} className="right-0 top-full mt-2 w-64 p-2">
        <div className="border-b border-ink/10 px-3 pb-3 pt-2">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-sm text-ink-500">{user.email}</p>
        </div>
        <Link
          to="/account"
          onClick={close}
          className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-cream-100"
        >
          <ReceiptText className="h-4 w-4" aria-hidden="true" />
          Profile and orders
        </Link>
        <button
          type="button"
          onClick={() => {
            close();
            onLogOut();
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-cream-100"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </Popover>
    </div>
  );
};

export const Header = () => {
  const { user, logOut } = useContext(UserContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = useSelector(selectCartCount);
  const onlineStatus = useOnlineStatus();
  const showToast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => setIsMenuOpen(false), [pathname]);

  const goToLogin = () => navigate("/login", { state: { from: pathname } });
  const handleLogOut = () => {
    logOut();
    showToast("You are logged out");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream-50/95 backdrop-blur">
      {!onlineStatus && (
        <p
          role="alert"
          className="flex items-center justify-center gap-2 bg-ink px-4 py-2 text-sm text-white"
        >
          <WifiOff className="h-4 w-4" aria-hidden="true" />
          You are offline. Photos and ordering may not work.
        </p>
      )}

      <div className="shell flex h-16 items-center gap-2 lg:h-20">
        <Link to="/" aria-label="Foodie Hub home" className="shrink-0 rounded-xl">
          <Logo />
        </Link>
        <div className="ml-2 hidden min-w-0 md:block">
          <LocationSelector />
        </div>

        <nav aria-label="Main" className="ml-auto hidden items-center lg:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-brand-600" : "text-ink-600 hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-brand-600"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-3">
          <button
            type="button"
            aria-label="Search food"
            onClick={() => navigate("/", { state: { focusSearch: true } })}
            className={`${iconButton} hidden sm:grid`}
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          <NavLink
            to="/cart"
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className={({ isActive }) =>
              `${iconButton} relative ${isActive ? "text-brand-600" : ""}`
            }
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="absolute -right-0.5 -top-0.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-brand-600 px-1 text-[11px] font-bold tabular-nums text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </NavLink>

          {user ? (
            <AccountMenu user={user} onLogOut={handleLogOut} />
          ) : (
            <>
              <button
                type="button"
                aria-label="Login"
                onClick={goToLogin}
                className={`${iconButton} sm:hidden`}
              >
                <UserRound className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToLogin}
                className="btn-dark ml-2 hidden sm:inline-flex"
              >
                Login
              </button>
            </>
          )}

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`${iconButton} lg:hidden`}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto", transitionEnd: { overflow: "visible" } }}
            exit={{ height: 0, overflow: "hidden" }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-ink/10 lg:hidden"
          >
            <nav aria-label="Mobile" className="shell py-3">
              <div className="mb-1 md:hidden">
                <LocationSelector />
              </div>
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({ isActive }) =>
                    `block rounded-xl px-3 py-3 font-semibold ${
                      isActive ? "bg-brand-50 text-brand-600" : "hover:bg-cream-100"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
