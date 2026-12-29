// The smile and tongue come from the original Foodie Hub logo.
export const SmileMark = ({ className = "h-10 w-10" }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect width="40" height="40" rx="13" className="fill-brand-500" />
    <path
      d="M7.5 14.5c5.5 8 19.5 8 25 0"
      fill="none"
      stroke="#fff"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M11 23.2l6.8 2.3-1.7 5.2a3.6 3.6 0 0 1-6.8-2.2z"
      fill="#fff"
    />
  </svg>
);

const Logo = ({ light = false }) => (
  <span className="flex items-center gap-2.5">
    <SmileMark />
    <span
      className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}
    >
      Foodie Hub
    </span>
  </span>
);

export default Logo;
