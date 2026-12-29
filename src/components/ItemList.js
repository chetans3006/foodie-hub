import DishImage from "./DishImage";
import QuantityControl from "./QuantityControl";
import VegMark from "./VegMark";

const ItemList = ({ items }) => (
  <ul className="divide-y divide-ink/10">
    {items.map((item) => (
      <li key={item.id} className="flex items-start justify-between gap-5 py-6">
        <div className="min-w-0 flex-1 pt-1">
          <VegMark isVeg={item.isVeg} />
          <h4 className="mt-2 font-display text-lg font-bold leading-snug">
            {item.name}
          </h4>
          <p className="mt-1 font-semibold tabular-nums">₹{item.price}</p>
          {item.description && (
            <p className="mt-2 line-clamp-2 text-sm text-ink-600">
              {item.description}
            </p>
          )}
        </div>
        <div className="flex w-32 shrink-0 flex-col items-center sm:w-36">
          <DishImage
            src={item.image}
            category={item.category}
            width={320}
            height={260}
            className="h-28 w-full rounded-2xl"
          />
          <QuantityControl item={item} className="-mt-5 w-28" />
        </div>
      </li>
    ))}
  </ul>
);

export default ItemList;
