import {
  Users,
  TrendingUp,
  Package,
  PackageCheck,
  AlertTriangle,
  Boxes,
  Layers,
} from "lucide-react";
import KpiCard from "./KpiCard";
import { KpiGridSkeleton } from "./DashboardSkeleton";
import { formatMontant, formatNumber } from "../../utils/dashboard.utils";

const KPI_CONFIG = [
  {
    key: "totalClients",
    label: "Total clients",
    icon: Users,
    color: "text-slate-700",
    bg: "bg-slate-50",
  },

  {
    key: "totalArticles",
    label: "Total articles",
    icon: Package,
    color: "text-slate-700",
    bg: "bg-slate-50",
  },
  {
    key: "articlesActifs",
    label: "Articles actifs",
    icon: PackageCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    key: "articlesStockAlerte",
    label: "Alertes stock",
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
  },
  {
    key: "unitesEnStock",
    label: "Unités en stock",
    icon: Boxes,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    key: "packsDisponibles",
    label: "Packs disponibles",
    icon: Layers,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    key: "valeurCommercialeStock",
    label: "valeur commerciale en stock",
    icon: TrendingUp,
    color: "text-(--color-third)",
    bg: "bg-slate-50",
  },
  {
    key: "chaiffreAffaireValidee",
    label: "Chiffre d'affaire validé",
    icon: TrendingUp,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

export default function DashboardKpiGrid({ data, isLoading, isError }) {
  if (isLoading) return <KpiGridSkeleton />;
  if (isError || !data) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-sm text-red-700">
        Impossible de charger les statistiques du dashboard.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {KPI_CONFIG.map((kpi) => {
        const rawValue = data[kpi.key];
        const isMoney = kpi.key === "valeurCommercialeStock";
        const displayValue = isMoney
          ? formatMontant(rawValue)
          : formatNumber(rawValue);

        if (kpi.key == "totalClients") {
          return (
            <KpiCard
              key={kpi.key}
              label={kpi.label}
              value={displayValue}
              subValue={data.nouveauxClients}
              subValueIcon={TrendingUp}
              icon={kpi.icon}
              colorClass={kpi.color}
              bgClass={kpi.bg}
            />
          );
        }
        return (
          <KpiCard
            key={kpi.key}
            label={kpi.label}
            value={displayValue}
            icon={kpi.icon}
            colorClass={kpi.color}
            bgClass={kpi.bg}
          />
        );
      })}
    </div>
  );
}
