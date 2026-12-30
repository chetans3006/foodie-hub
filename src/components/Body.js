import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigationType, useSearchParams } from "react-router-dom";
import { Clock3, Star } from "lucide-react";
import {
  findCategory,
  getMinutes,
  popularRestaurants,
  recommendedDishes,
  restaurants,
  searchRestaurants,
} from "../utils/restaurants";
import useOnlineStatus from "../utils/useOnlineStatus";
import usePageTitle from "../utils/usePageTitle";
import CategoryRail from "./CategoryRail";
import DishCard from "./DishCard";
import EmptyState from "./EmptyState";
import Hero from "./Hero";
import OfferBanners from "./OfferBanners";
import RestaurantGrid from "./RestaurantGrid";
import TopRated from "./TopRated";

const FAST_MINUTES = 25;

const SORTS = {
  recommended: { label: "Recommended", compare: null },
  time: { label: "Delivery time", compare: (a, b) => getMinutes(a) - getMinutes(b) },
  costLow: { label: "Cost: low to high", compare: (a, b) => a.cost - b.cost },
  costHigh: { label: "Cost: high to low", compare: (a, b) => b.cost - a.cost },
};

const FilterChip = ({ isActive, onClick, icon: Icon, children }) => (
  <button
    type="button"
    aria-pressed={isActive}
    onClick={onClick}
    className={`btn !px-4 border ${
      isActive
        ? "border-ink bg-ink text-white"
        : "border-ink/15 bg-white hover:border-ink/40"
    }`}
  >
    <Icon className="h-4 w-4" aria-hidden="true" />
    {children}
  </button>
);

const Body = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [topRatedOnly, setTopRatedOnly] = useState(false);
  const [fastOnly, setFastOnly] = useState(false);
  const [sort, setSort] = useState("recommended");
  const resultsRef = useRef(null);
  const navigationType = useNavigationType();
  const onlineStatus = useOnlineStatus();
  usePageTitle("Food delivery from kitchens near you");

  const query = searchParams.get("q") ?? "";
  const category = findCategory(searchParams.get("category"));
  const isSearching = Boolean(query || category);

  // Bring results into view for a new search, but let Back restore the scroll.
  useEffect(() => {
    if (!isSearching || navigationType === "POP") return;
    resultsRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [query, category?.label]);

  const results = useMemo(() => {
    let list = query ? searchRestaurants(restaurants, query) : restaurants;
    if (category) {
      list = list.filter((restaurant) =>
        restaurant.cuisines.some((cuisine) =>
          category.cuisines.includes(cuisine),
        ),
      );
    }
    if (topRatedOnly) list = list.filter((r) => Number(r.rating) > 4);
    if (fastOnly) list = list.filter((r) => getMinutes(r) <= FAST_MINUTES);
    const { compare } = SORTS[sort];
    return compare ? [...list].sort(compare) : list;
  }, [query, category, topRatedOnly, fastOnly, sort]);

  const handleSearch = (text) => {
    setSearchParams(text ? { q: text } : {}, { preventScrollReset: true });
  };

  const handleReset = () => {
    setSearchParams({}, { preventScrollReset: true });
    setTopRatedOnly(false);
    setFastOnly(false);
    setSort("recommended");
  };

  if (!onlineStatus) {
    return (
      <div className="shell py-16">
        <EmptyState
          as="h1"
          title="You are offline"
          text="Check your internet connection. Restaurants will be back as soon as you are."
        />
      </div>
    );
  }

  const hasFilters =
    isSearching || topRatedOnly || fastOnly || sort !== "recommended";
  const heading = query
    ? `Results for “${query}”`
    : category
      ? `${category.label} near you`
      : "All restaurants near you";

  return (
    <>
      <Hero query={query} onSearch={handleSearch} />

      <div className="shell space-y-16 pt-12">
        <CategoryRail active={category?.label} />
        {!isSearching && (
          <>
            <OfferBanners />
            <section aria-labelledby="popular-title">
              <h2 id="popular-title" className="section-title">
                Popular right now
              </h2>
              <RestaurantGrid
                restaurants={popularRestaurants.slice(0, 4)}
                className="mt-6"
              />
            </section>
            <section aria-labelledby="dishes-title">
              <h2 id="dishes-title" className="section-title">
                Dishes worth ordering tonight
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
                {recommendedDishes.map((dish) => (
                  <DishCard key={`${dish.restaurantId}-${dish.id}`} dish={dish} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      {!isSearching && (
        <div className="mt-16">
          <TopRated />
        </div>
      )}

      <section
        ref={resultsRef}
        aria-labelledby="restaurants-title"
        className={`shell ${isSearching ? "pt-12" : "pt-16"}`}
      >
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h2 id="restaurants-title" className="section-title">
              {heading}
            </h2>
            <p className="mt-1 text-ink-600" aria-live="polite">
              {results.length} {results.length === 1 ? "restaurant" : "restaurants"}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FilterChip
              icon={Star}
              isActive={topRatedOnly}
              onClick={() => setTopRatedOnly((on) => !on)}
            >
              Rated above 4.0
            </FilterChip>
            <FilterChip
              icon={Clock3}
              isActive={fastOnly}
              onClick={() => setFastOnly((on) => !on)}
            >
              {FAST_MINUTES} mins or less
            </FilterChip>
            <select
              aria-label="Sort restaurants"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-[2.65rem] cursor-pointer rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold hover:border-ink/40"
            >
              {Object.entries(SORTS).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 text-sm font-semibold text-brand-600 underline underline-offset-4"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {results.length ? (
          <RestaurantGrid restaurants={results} className="mt-6" />
        ) : (
          <div className="mt-8">
            <EmptyState
              title="Nothing on the menu for that"
              text="Try a different dish, restaurant or cuisine, or clear your filters."
            >
              <button type="button" className="btn-primary" onClick={handleReset}>
                Show all restaurants
              </button>
            </EmptyState>
          </div>
        )}
      </section>
    </>
  );
};

export default Body;
