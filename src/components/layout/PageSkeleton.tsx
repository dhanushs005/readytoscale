export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="skeleton h-8 w-56 max-w-full rounded-sm" />
      <div className="skeleton mt-3 h-4 w-80 max-w-full rounded-sm" />
      <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="skeleton aspect-[4/5] w-full" />
            <div className="skeleton h-3 w-20" />
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
