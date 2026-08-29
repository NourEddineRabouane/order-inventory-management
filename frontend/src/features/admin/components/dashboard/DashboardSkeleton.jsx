import Skeleton from "@mui/material/Skeleton";

export function KpiGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-lg border border-slate-200 p-5"
        >
          <Skeleton variant="text" width={100} className="mb-2" />
          <Skeleton variant="text" width={60} height={36} />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton({ height = "h-64" }) {
  return (
    <div
      className={`bg-white rounded-lg border border-slate-200 p-4 ${height} flex items-center justify-center`}
    >
      <Skeleton variant="rounded" width="100%" height="100%" />
    </div>
  );
}

export function ListSkeleton({ rows = 5 }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={40} />
      ))}
    </div>
  );
}
