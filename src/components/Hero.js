import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { heroDishes, restaurants } from "../utils/restaurants";
import DishImage from "./DishImage";
import SearchBar from "./SearchBar";

const POPULAR_SEARCHES = ["Biryani", "Pizza", "Momos"];
const TILE_OFFSETS = ["mt-12", "mt-0", "mt-20"];

const Hero = ({ query, onSearch }) => (
  <section className="relative z-10 bg-cream-200">
    <div className="shell grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="min-w-0"
      >
        <h1 className="text-[min(2.6rem,11vw)] font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
          Good food is right around the{" "}
          <span className="relative inline-block">
            corner
            <svg
              viewBox="0 0 200 30"
              preserveAspectRatio="none"
              className="absolute -bottom-3 left-0 h-4 w-full sm:-bottom-4 sm:h-5"
              aria-hidden="true"
            >
              <motion.path
                d="M6 6c45 26 143 26 188 0"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                className="stroke-brand-500"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
              />
            </svg>
          </span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-ink-600">
          {restaurants.length} kitchens near you, from smoky dhaba curries to
          fresh steamed momos.
        </p>
        <div className="mt-6 max-w-xl">
          <SearchBar query={query} onSearch={onSearch} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-1 text-sm">
          <span className="text-ink-600">Popular:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onSearch(term)}
              className="rounded-full px-2 py-1.5 font-semibold underline decoration-brand-500 decoration-2 underline-offset-4 hover:text-brand-700"
            >
              {term}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid min-w-0 grid-cols-3 gap-3 sm:gap-5">
        {heroDishes.map((dish, index) => (
          <motion.div
            key={dish.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1, duration: 0.5, ease: "easeOut" }}
            className={TILE_OFFSETS[index]}
          >
            <Link
              to={`/restaurants/${dish.restaurantId}?dish=${encodeURIComponent(dish.name)}`}
              className="group block rounded-[2rem]"
            >
              <span className="block overflow-hidden rounded-full shadow-lift">
                <DishImage
                  src={dish.image}
                  width={480}
                  height={820}
                  eager
                  className="aspect-[1/1.7] w-full transition-transform duration-700 group-hover:scale-105"
                />
              </span>
              <span className="mt-3 block text-center text-sm font-semibold leading-tight">
                {dish.name}
              </span>
              <span className="mt-0.5 block text-center text-sm text-ink-600">
                ₹{dish.price}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
