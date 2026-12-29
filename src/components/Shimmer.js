const Bone = ({ className }) => (
  <div className={`rounded-lg bg-cream-200 ${className}`} />
);

const Shimmer = () => (
  <div role="status" aria-label="Loading" className="shell animate-pulse py-10">
    <Bone className="h-8 w-56" />
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="panel overflow-hidden">
          <Bone className="aspect-[3/2] !rounded-none" />
          <div className="space-y-3 p-4">
            <Bone className="h-4 w-3/4" />
            <Bone className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const MenuShimmer = () => (
  <div
    role="status"
    aria-label="Loading menu"
    className="shell animate-pulse space-y-6 py-6"
  >
    <Bone className="h-4 w-32" />
    <Bone className="h-64 !rounded-3xl" />
    <Bone className="h-12 !rounded-full" />
    {Array.from({ length: 4 }, (_, index) => (
      <div key={index} className="panel flex items-center justify-between p-6">
        <div className="w-1/2 space-y-3">
          <Bone className="h-4 w-3/4" />
          <Bone className="h-3 w-1/4" />
        </div>
        <Bone className="h-24 w-28 !rounded-2xl" />
      </div>
    ))}
  </div>
);

export default Shimmer;
