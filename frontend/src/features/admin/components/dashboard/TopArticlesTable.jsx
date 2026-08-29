import { ListSkeleton } from "./DashboardSkeleton";
import { formatNumber } from "../../utils/dashboard.utils";
import { Trophy } from "lucide-react";

export default function TopArticlesTable({ data, isLoading, isError }) {
  if (isLoading) return <ListSkeleton rows={5} />;
  if (isError) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-4 text-sm text-red-600">
        Impossible de charger le top articles.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
        <Trophy size={16} className="text-amber-500" />
        <h3 className="text-sm font-semibold text-slate-700">
          Articles les plus commandés
        </h3>
      </div>
      {!data || data.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-400">
          Aucune commande trouvée pour cette période.
        </div>
      ) : (
        <div className="divide-y divide-slate-50">
          {data.map((item, idx) => (
            <div
              key={item.articleId}
              className="px-4 py-3 flex items-center justify-between hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${idx < 3 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}
                >
                  {idx + 1}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm text-slate-700 font-medium">
                    {item.libelle}
                  </span>
                  <span className="text-sm text-slate-500">
                    {item?.conditionnement}
                  </span>
                </div>
              </div>
              <span className="text-sm text-slate-500">
                {formatNumber(item.quantiteTotale)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
