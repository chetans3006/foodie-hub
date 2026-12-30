import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { topRatedRestaurants } from "../utils/restaurants";
import DishImage from "./DishImage";
import Rating from "./Rating";

const TopRated = () => (
  <section aria-labelledby="top-rated-title" className="bg-ink text-white">
    <div className="shell py-14 lg:py-16">
      <h2 id="top-rated-title" className="section-title !text-white">
        Top rated by regulars
      </h2>
      <ol className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {topRatedRestaurants.map((restaurant) => (
          <li key={restaurant.id} className="border-t border-white/15">
            <Link
              to={`/restaurants/${restaurant.id}`}
              className="group flex items-center gap-4 rounded-xl py-4"
            >
              <DishImage
                src={restaurant.image}
                width={160}
                height={160}
                className="h-16 w-16 shrink-0 rounded-2xl"
              />
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-bold transition-colors group-hover:text-brand-400">
                  {restaurant.name}
                </h3>
                <p className="truncate text-sm text-white/70">
                  {restaurant.cuisines.join(", ")}
                </p>
              </div>
              <Rating value={restaurant.rating} />
              <ArrowUpRight
                className="hidden h-5 w-5 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:block"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default TopRated;
