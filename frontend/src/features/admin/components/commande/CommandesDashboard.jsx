import { DashboardSkeleton } from "./CommandeSkeleton";

import {
  ShoppingCart,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  CalendarDays,
  Percent,
  Receipt,
} from "lucide-react";
import { useCommandeStats } from "../../hooks/useCrudCommandes";
import { formatMontant } from "../../utils/commande.utils";



const VOLUME_CARDS = [
  {
    key: "totalCommandes",
    label: "Total commandes",
    icon: ShoppingCart,
    color: "text-slate-700",
    bg: "bg-slate-50",
  },
  {
    key: "commandesEnAttente",
    label: "En attente",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    key: "commandesValidees",
    label: "Validées",
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    key: "commandesAnnulees",
    label: "Annulées",
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
  },
];

export default function CommandesDashboard() {
  const { data: stats, isLoading, isError } = useCommandeStats();

  if (isLoading) return <DashboardSkeleton />;
  if (isError || !stats) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-sm text-amber-800">
        ⚠️ Impossible de charger les statistiques. L'endpoint{" "}
        <code>/admin/commandes/stats</code> est peut-être absent du backend.
      </div>
    );
  }

  return (
    <div className="space-y-4 mb-6 bg-slate-50 p-2 rounded-lg">
      {/* Rangée 1 : volumes par statut */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {VOLUME_CARDS.map((card) => {
          const Icon = card.icon;
          const value = stats[card.key] ?? 0;
          return (
            <div
              key={card.key}
              className={`${card.bg} rounded-lg border border-slate-200 p-5 flex items-center justify-between`}
            >
              <div>
                <p className="text-sm text-slate-500 mb-1">{card.label}</p>
                <p className={`text-2xl font-bold ${card.color}`}>{value}</p>
              </div>
              <Icon size={24} className={`${card.color} opacity-60`} />
            </div>
          );
        })}
      </div>

      {/* Rangée 2 : montants & indicateurs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Chiffre d'affaires */}
        <div className="bg-white rounded-lg border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Chiffre d'affaires</p>
            <p className="text-2xl font-bold text-slate-700">
              {formatMontant(stats.montantTotalValide)}
            </p>
          </div>
          <Receipt size={24} className="text-slate-700 opacity-60" />
        </div>

        {/* Panier moyen */}
        <div className="bg-blue-50 rounded-lg border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Panier moyen</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatMontant(stats.panierMoyen)}
            </p>
          </div>
          <TrendingUp size={24} className="text-blue-600 opacity-60" />
        </div>

        {/* Commandes aujourd'hui */}
        <div className="bg-purple-50 rounded-lg border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Aujourd'hui</p>
            <p className="text-2xl font-bold text-purple-600">
              {stats.commandesAujourdHui ?? 0}
            </p>
          </div>
          <CalendarDays size={24} className="text-purple-600 opacity-60" />
        </div>

        {/* Taux d'annulation */}
        <div className="bg-red-50 rounded-lg border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Taux d'annulation</p>
            <p className="text-2xl font-bold text-red-500">
              {Number(stats.tauxAnnulation ?? 0).toFixed(2)}%
            </p>
          </div>
          <Percent size={24} className="text-red-500 opacity-60" />
        </div>
      </div>
    </div>
  );
}
