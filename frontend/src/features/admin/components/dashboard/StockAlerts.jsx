import { ListSkeleton } from "./DashboardSkeleton";
import { AlertTriangle } from "lucide-react";

export default function StockAlerts({ data, isLoading, isError }) {
  if (isLoading) return <ListSkeleton rows={5} />;
  if (isError) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-4 text-sm text-red-600">
        Impossible de charger les alertes stock.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
        <AlertTriangle size={16} className="text-red-500" />
        <h3 className="text-sm font-semibold text-slate-700">Alertes stock</h3>
      </div>
      {!data || data.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-400">
          Aucune alerte stock.
        </div>
      ) : (
        <div className="divide-y divide-slate-50">
          {data.map((item) => {
            const ratio = Math.min(
              100,
              Math.round((item.stock / item.stockAlerte) * 100),
            );
            const isCritical = item.stock <= item.stockAlerte * 0.5;
            return (
              <div key={item.articleId} className="px-4 py-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700">
                    {item.libelle}
                  </span>
                  <span
                    className={`text-xs font-semibold ${isCritical ? "text-red-600" : "text-amber-600"}`}
                  >
                    {item.stock} / {item.stockAlerte}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${isCritical ? "bg-red-500" : "bg-amber-500"}`}
                    style={{ width: `${ratio}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
