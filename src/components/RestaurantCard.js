import { Clock3, Tag } from "lucide-react";
import DishImage from "./DishImage";
import Rating from "./Rating";

const RestaurantCard = ({
  name,
  cuisines,
  deliveryTime,
  rating,
  image,
  cost,
  coupon,
}) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
    <div className="relative overflow-hidden">
      <DishImage
        src={image}
        alt=""
        width={560}
        height={373}
        className="aspect-[3/2] w-full transition-transform duration-500 group-hover:scale-105"
      />
      {coupon && (
        <p className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-brand-700">
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          {coupon.title} {coupon.detail}
        </p>
      )}
    </div>

    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="line-clamp-1 text-lg font-bold">{name}</h3>
        <Rating value={rating} />
      </div>
      <p className="mt-0.5 line-clamp-1 text-sm text-ink-600">
        {cuisines.join(", ")}
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm text-ink-600">
        {deliveryTime && (
          <span className="flex items-center gap-1.5">
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            {deliveryTime}
          </span>
        )}
        <span>{cost ? `₹${cost} for two` : "Delivery available"}</span>
      </div>
    </div>
  </article>
);

export const withPromotedLabel = (Card) => (props) => (
  <div className="relative h-full">
    <span className="absolute left-3 top-3 z-10 rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-white">
      Promoted
    </span>
    <Card {...props} />
  </div>
);

export default RestaurantCard;
