import { Link } from "react-router-dom";
import { FOOD_CATEGORIES } from "../utils/restaurants";
import DishImage from "./DishImage";

const CategoryRail = ({ active }) => (
  <section aria-labelledby="categories-title">
    <h2 id="categories-title" className="section-title">
      What are you craving?
    </h2>
    <ul className="no-scrollbar -mx-4 mt-5 flex gap-3 overflow-x-auto px-4 py-2 sm:-mx-6 sm:gap-5 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-10 lg:gap-3 lg:px-0">
      {FOOD_CATEGORIES.map(({ label, image }) => {
        const isActive = active === label;
        return (
          <li key={label} className="shrink-0">
            <Link
              to={isActive ? "/" : `/?category=${encodeURIComponent(label)}`}
              preventScrollReset
              aria-current={isActive ? "true" : undefined}
              className="group block w-20 rounded-2xl text-center sm:w-24 lg:w-full"
            >
              <span
                className={`block rounded-full p-1 transition-shadow ${
                  isActive ? "ring-[3px] ring-brand-600" : ""
                }`}
              >
                <DishImage
                  src={image}
                  width={200}
                  height={200}
                  className="aspect-square w-full rounded-full transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span
                className={`mt-2 block text-sm font-semibold ${isActive ? "text-brand-600" : ""}`}
              >
                {label}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </section>
);

export default CategoryRail;
