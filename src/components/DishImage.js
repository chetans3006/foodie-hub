import { useEffect, useState } from "react";
import { CakeSlice, CupSoda, Salad, Utensils, Wheat } from "lucide-react";
import { resizeImage } from "../utils/images";

const PLACEHOLDER_ICONS = [
  [/beverage|coffee|tea|smoothie/i, CupSoda],
  [/dessert|sweet|cake|pastr/i, CakeSlice],
  [/bread/i, Wheat],
  [/salad|vegetable/i, Salad],
];

// Food photo at the rendered size. Falls back to a tile when the dish has no
// photo or the photo fails to load.
const DishImage = ({
  src,
  alt = "",
  category = "",
  width = 400,
  height,
  eager = false,
  className = "",
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    const [, Icon] = PLACEHOLDER_ICONS.find(([pattern]) =>
      pattern.test(category),
    ) || [null, Utensils];
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={`grid place-items-center bg-cream-200 text-brand-600 ${className}`}
      >
        <Icon className="h-1/3 w-1/3 max-w-[3rem]" strokeWidth={1.5} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={resizeImage(src, width, height)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`bg-cream-200 object-cover ${className}`}
    />
  );
};

export default DishImage;
