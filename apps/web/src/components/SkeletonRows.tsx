export function SkeletonRows({ count = 3 }: { count?: number }) {
  return (
    <ul className="divide-y divide-slate-100" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i} className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 animate-pulse rounded-full bg-slate-200" />
            <span className="h-4 w-32 animate-pulse rounded bg-slate-200" />
          </div>
          <span className="h-6 w-16 animate-pulse rounded-full bg-slate-200" />
        </li>
      ))}
    </ul>
  );
}
