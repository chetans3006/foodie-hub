import { Star } from "lucide-react";

const Rating = ({ value }) => (
  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-leaf px-2 py-1 text-xs font-bold tabular-nums text-white">
    <Star className="h-3 w-3 fill-current" aria-hidden="true" />
    <span className="sr-only">Rated</span>
    {value}
  </span>
);

export default Rating;
