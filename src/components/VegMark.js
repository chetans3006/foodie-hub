const VegMark = ({ isVeg }) => (
  <span
    role="img"
    aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
    className={`grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border-[1.5px] bg-white ${
      isVeg ? "border-leaf" : "border-red-700"
    }`}
  >
    <span
      className={`h-1.5 w-1.5 rounded-full ${isVeg ? "bg-leaf" : "bg-red-700"}`}
    />
  </span>
);

export default VegMark;
