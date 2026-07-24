// Small presentational helpers: empty states and loading skeletons.

export function EmptyState({ icon, title, hint, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-10 text-center">
      {icon && (
        <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-muted">
          {icon}
        </div>
      )}
      <p className="text-sm font-semibold text-text">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-sm text-muted">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="card p-5">
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-3 h-8 w-32" />
      <div className="skeleton mt-3 h-3 w-20" />
    </div>
  );
}

export function BlockSkeleton({ className = "h-72" }) {
  return (
    <div className="card p-5">
      <div className="skeleton h-4 w-40" />
      <div className={`skeleton mt-4 w-full ${className}`} />
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatSkeleton key={i} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <BlockSkeleton />
        <BlockSkeleton />
      </div>
      <BlockSkeleton className="h-64" />
    </div>
  );
}
