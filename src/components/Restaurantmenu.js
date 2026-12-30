import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Check, Search, Tag, X } from "lucide-react";
import { applyCoupon } from "../utils/cartSlice";
import usePageTitle from "../utils/usePageTitle";
import useRestaurant from "../utils/useRestaurant";
import DishImage from "./DishImage";
import EmptyState from "./EmptyState";
import Rating from "./Rating";
import RestaurantCategory from "./RestaurantCategory";
import { MenuShimmer } from "./Shimmer";

const sectionId = (category) =>
  `menu-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

const RestaurantHeader = ({ restaurant }) => {
  const dispatch = useDispatch();
  const { coupon } = restaurant;
  const isApplied =
    useSelector((store) => store.cart.coupon) === coupon.code;

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white md:grid-cols-[1.1fr_1fr]">
      <div className="order-2 flex flex-col items-start justify-center p-6 sm:p-9 md:order-1">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          {restaurant.name}
        </h1>
        <p className="mt-2 text-white/75">{restaurant.cuisines.join(", ")}</p>
        <dl className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
          <div>
            <dt className="text-white/65">Rating</dt>
            <dd className="mt-1.5">
              <Rating value={restaurant.rating} />
            </dd>
          </div>
          <div>
            <dt className="text-white/65">Delivery</dt>
            <dd className="mt-1.5 text-base font-semibold">
              {restaurant.deliveryTime}
            </dd>
          </div>
          <div>
            <dt className="text-white/65">For two</dt>
            <dd className="mt-1.5 text-base font-semibold">₹{restaurant.cost}</dd>
          </div>
        </dl>
        <button
          type="button"
          disabled={isApplied}
          onClick={() => dispatch(applyCoupon(coupon.code))}
          className="btn mt-7 bg-white !px-4 text-ink hover:bg-cream-200 disabled:!opacity-100"
        >
          {isApplied ? (
            <Check className="h-4 w-4 text-leaf" aria-hidden="true" />
          ) : (
            <Tag className="h-4 w-4 text-brand-600" aria-hidden="true" />
          )}
          {isApplied
            ? `${coupon.code} applied`
            : `${coupon.title} ${coupon.detail}, use ${coupon.code}`}
        </button>
      </div>
      <DishImage
        src={restaurant.image}
        alt={`Food from ${restaurant.name}`}
        width={900}
        height={640}
        eager
        className="order-1 h-52 w-full md:order-2 md:h-full md:min-h-[21rem]"
      />
    </div>
  );
};

const Restaurantmenu = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const restaurant = useRestaurant(id);
  const [menuQuery, setMenuQuery] = useState(searchParams.get("dish") ?? "");
  const [vegOnly, setVegOnly] = useState(false);
  const [closed, setClosed] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const menuRef = useRef(null);
  usePageTitle(restaurant?.name ?? "Menu");

  useEffect(() => {
    setMenuQuery(searchParams.get("dish") ?? "");
    setVegOnly(false);
    setClosed([]);
    setActiveCategory(null);
  }, [id, searchParams]);

  const menu = useMemo(() => {
    const needle = menuQuery.trim().toLowerCase();
    return (restaurant?.menu ?? [])
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            (!vegOnly || item.isVeg) &&
            (item.name.toLowerCase().includes(needle) ||
              section.category.toLowerCase().includes(needle)),
        ),
      }))
      .filter((section) => section.items.length);
  }, [restaurant, menuQuery, vegOnly]);

  // Links to a dish land on the menu, not on the restaurant header.
  useEffect(() => {
    if (!restaurant || !searchParams.get("dish")) return undefined;
    const frame = requestAnimationFrame(() =>
      menuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [restaurant, searchParams]);

  // Highlight the category currently under the sticky toolbar.
  useEffect(() => {
    if (!menu.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting &&
            setActiveCategory(entry.target.dataset.category),
        ),
      { rootMargin: "-190px 0px -70% 0px" },
    );
    document
      .querySelectorAll("[data-category]")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [menu]);

  if (restaurant === null) return <MenuShimmer />;
  if (restaurant === undefined) {
    return (
      <div className="shell py-16">
        <EmptyState
          as="h1"
          title="Restaurant not found"
          text="It may have closed or the link might be wrong. There are plenty of other kitchens open."
        >
          <Link to="/" className="btn-primary">
            Browse restaurants
          </Link>
        </EmptyState>
      </div>
    );
  }

  const isFiltering = Boolean(menuQuery.trim()) || vegOnly;
  const toggle = (category) =>
    setClosed((list) =>
      list.includes(category)
        ? list.filter((name) => name !== category)
        : [...list, category],
    );
  const jumpTo = (category) => {
    setClosed((list) => list.filter((name) => name !== category));
    document
      .getElementById(sectionId(category))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const clearFilters = () => {
    setMenuQuery("");
    setVegOnly(false);
  };

  return (
    <div className="shell py-5">
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-1.5 rounded-lg py-1 text-sm font-semibold text-ink-600 hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All restaurants
      </Link>

      <RestaurantHeader restaurant={restaurant} />

      <div className="sticky top-16 z-30 -mx-4 mt-6 bg-cream-50 px-4 py-3 sm:-mx-6 sm:px-6 lg:top-20 lg:mx-0 lg:px-0">
        <div className="flex items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label={`Search the ${restaurant.name} menu`}
              placeholder="Search this menu"
              className="field !rounded-full !px-11"
              value={menuQuery}
              onChange={(event) => setMenuQuery(event.target.value)}
            />
            {menuQuery && (
              <button
                type="button"
                aria-label="Clear menu search"
                onClick={() => setMenuQuery("")}
                className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-ink-500 hover:bg-cream-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={vegOnly}
            onClick={() => setVegOnly((on) => !on)}
            className="flex shrink-0 items-center gap-2 rounded-full py-2 text-sm font-semibold"
          >
            <span
              className={`flex h-6 w-10 rounded-full p-0.5 transition-colors ${
                vegOnly ? "bg-leaf" : "bg-ink/25"
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white transition-transform ${
                  vegOnly ? "translate-x-4" : ""
                }`}
              />
            </span>
            Veg only
          </button>
        </div>

        <nav
          aria-label="Menu categories"
          className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-0.5 lg:hidden"
        >
          {menu.map(({ category }) => (
            <button
              key={category}
              type="button"
              onClick={() => jumpTo(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeCategory === category
                  ? "bg-ink text-white"
                  : "bg-cream-200 hover:bg-cream-300"
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>

      <div
        ref={menuRef}
        className="mt-3 grid scroll-mt-28 items-start gap-8 lg:scroll-mt-20 lg:grid-cols-[14rem_1fr]"
      >
        <nav
          aria-label="Menu categories"
          className="sticky top-44 hidden lg:block"
        >
          <ul className="space-y-1">
            {menu.map(({ category, items }) => (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => jumpTo(category)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left font-semibold transition-colors ${
                    activeCategory === category
                      ? "bg-brand-50 text-brand-600"
                      : "text-ink-600 hover:bg-cream-200 hover:text-ink"
                  }`}
                >
                  {category}
                  <span className="text-sm font-normal tabular-nums">
                    {items.length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-4">
          <h2 className="sr-only">Menu</h2>
          {menu.map((section) => (
            <div key={section.category} data-category={section.category}>
              <RestaurantCategory
                id={sectionId(section.category)}
                data={section}
                showItems={isFiltering || !closed.includes(section.category)}
                setShowIndex={() => toggle(section.category)}
              />
            </div>
          ))}
          {!menu.length && (
            <EmptyState
              title="No dishes match"
              text={`${restaurant.name} has nothing for that search. Try another dish or clear the filters.`}
            >
              <button type="button" className="btn-primary" onClick={clearFilters}>
                Show full menu
              </button>
            </EmptyState>
          )}
          {isFiltering && menu.length > 0 && (
            <button type="button" className="btn-outline" onClick={clearFilters}>
              Show full menu
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Restaurantmenu;
