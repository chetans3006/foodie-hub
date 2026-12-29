const EmptyBowl = () => (
  <svg viewBox="0 0 200 150" className="mx-auto h-36 w-48" aria-hidden="true">
    <ellipse cx="100" cy="136" rx="66" ry="7" className="fill-cream-300" />
    <path
      d="M78 38c-7-9 7-14 0-24M100 34c-7-9 7-14 0-24M122 38c-7-9 7-14 0-24"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      className="stroke-brand-200"
    />
    <path d="M28 58h144c0 42-28 70-72 70S28 100 28 58z" className="fill-brand-500" />
    <ellipse cx="100" cy="58" rx="72" ry="11" className="fill-brand-700" />
    <path
      d="M74 88c10 15 42 15 52 0"
      fill="none"
      stroke="#fff"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path d="M80 100l13 4-3 9a6.7 6.7 0 0 1-12.7-4z" fill="#fff" />
  </svg>
);

const EmptyState = ({ title, text, children, as: Heading = "h2" }) => (
  <div className="panel mx-auto w-full max-w-xl px-6 py-12 text-center">
    <EmptyBowl />
    <Heading className="mt-5 text-2xl font-bold">{title}</Heading>
    <p className="mx-auto mt-2 max-w-sm text-ink-600">{text}</p>
    {children && (
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    )}
  </div>
);

export default EmptyState;
