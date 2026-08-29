import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

import StatusBarChart from "./StatusBarChart";

export default function CommandesDashboard({ stats }) {
  const montantTotal = stats?.globales?.montantTotal ?? 0;
  const totalCommandes = stats?.globales?.totalCommandes ?? 0;
  const panierMoyen = stats?.globales?.panierMoyen ?? 0;

  // Calcul du taux d'annulation (multiplication par 100 et protection contre la division par 0 -> NaN)
  const commandensAnnulees = Number(
    stats?.parStatus?.find((s) => s.status === "ANNULEE")?.total ?? 0,
  );
  const tauxAnnulation =
    totalCommandes > 0 ? (commandensAnnulees / totalCommandes) * 100 : 0;

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cartes statistiques */}
        <div className="">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Statistiques
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Carte 1 : Total dépensé */}
            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-red-50 text-red-600">
                <AccountBalanceWalletOutlinedIcon fontSize="medium" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total dépensé
                </p>
                <p className="text-xl font-bold text-slate-800 mt-0.5">
                  {montantTotal.toFixed(2)} DH
                </p>
              </div>
            </div>

            {/* Carte 2 : Panier moyen */}
            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-slate-100 text-slate-700">
                <ShoppingCartOutlinedIcon fontSize="medium" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Panier moyen
                </p>
                <p className="text-xl font-bold text-slate-800 mt-0.5">
                  {panierMoyen.toFixed(2)} DH
                </p>
              </div>
            </div>

            {/* Carte 3 : Total commandes */}
            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-slate-100 text-slate-700">
                <ShoppingBagOutlinedIcon fontSize="medium" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total commandes
                </p>
                <p className="text-xl font-bold text-slate-800 mt-0.5">
                  {totalCommandes}
                </p>
              </div>
            </div>

            {/* Carte 4 : Taux d'annulation */}
            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-red-50 text-red-600">
                <CancelOutlinedIcon fontSize="medium" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Taux d'annulation
                </p>
                <p className="text-xl font-bold text-slate-800 mt-0.5">
                  {tauxAnnulation.toFixed(2)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Graphique par statut */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4">Les statuts</h2>
          <StatusBarChart parStatus={stats?.parStatus ?? []} />
        </div>
      </div>
    </div>
  );
}
