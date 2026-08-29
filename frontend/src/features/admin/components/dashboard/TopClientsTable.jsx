import { ListSkeleton } from "./DashboardSkeleton";
import { formatMontant, formatNumber } from "../../utils/dashboard.utils";
import { Crown } from "lucide-react";

// ajout du nom et prenom du client
export default function TopClientsTable({ data, isLoading, isError }) {
  if (isLoading) return <ListSkeleton rows={5} />;
  if (isError) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-4 text-sm text-red-600">
        Impossible de charger le top clients.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
        <Crown size={16} className="text-(--color-main)" />
        <h3 className="text-sm font-semibold text-slate-700">Top clients</h3>
      </div>
      {!data || data.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-400">
          Aucun client trouvé pour cette période.
        </div>
      ) : (
        <div className="divide-y divide-slate-50">
          {data.map((item, idx) => (
            <div
              key={item.clientId}
              className="px-4 py-3 flex items-center justify-between hover:bg-slate-50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${idx < 3 ? "bg-(--color-main) text-white" : "bg-slate-100 text-slate-500"}`}
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-slate-700 font-medium wrap-break-word">
                    <span className="text-sm font-semibold text-slate-700 shrink-0">
                      {item.nom} {item.prenom}
                    </span>{" "}
                    - {item.nomSociete}
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatNumber(item.nombreCommandes)} commande(s)
                  </p>
                </div>
              </div>
              <span className="text-sm font-semibold text-slate-700 shrink-0">
                {formatMontant(item.montantTotal)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
