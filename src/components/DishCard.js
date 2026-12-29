import { Link } from "react-router-dom";
import DishImage from "./DishImage";
import QuantityControl from "./QuantityControl";
import VegMark from "./VegMark";

const DishCard = ({ dish }) => (
  <article className="group">
    <div className="relative">
      <Link
        to={`/restaurants/${dish.restaurantId}?dish=${encodeURIComponent(dish.name)}`}
        aria-label={`${dish.name} at ${dish.restaurantName}`}
        className="block overflow-hidden rounded-3xl"
      >
        <DishImage
          src={dish.image}
          category={dish.category}
          width={480}
          height={480}
          className="aspect-square w-full transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="absolute inset-x-0 -bottom-5 flex justify-center">
        <QuantityControl item={dish} />
      </div>
    </div>
    <div className="mt-8 flex items-start gap-2">
      <span className="mt-1">
        <VegMark isVeg={dish.isVeg} />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold leading-snug">{dish.name}</h3>
        <p className="truncate text-sm text-ink-600">{dish.restaurantName}</p>
      </div>
      <p className="font-semibold tabular-nums">₹{dish.price}</p>
    </div>
  </article>
);

export default DishCard;
