import { useState, useMemo } from "react";
import Typography from "@mui/material/Typography";
import { getPeriodDates } from "../../utils/dashboard.utils";
import {
  useAdminDashboardStats,
  useClientEvolution,
  useArticlesByCategory,
  useTopArticles,
  useStockAlerts,
  useTopClients,
} from "../../hooks/useAdminDashboard";
import DashboardFilters from "./DashboardFilters";
import DashboardKpiGrid from "./DashboardKpiGrid";
import ClientEvolutionChart from "./ClientEvolutionChart";
import ArticlesByCategoryChart from "./ArticlesByCategoryChart";
import TopArticlesTable from "./TopArticlesTable";
import TopClientsTable from "./TopClientsTable";
import StockAlerts from "./StockAlerts";

export default function AdminDashboard() {
  // Période globale du dashboard
  const defaultPeriod = useMemo(() => {
    const p = getPeriodDates("last30");
    return { type: "last30", ...p };
  }, []);

  const [period, setPeriod] = useState(defaultPeriod);

  // Queries indépendantes
  const statsQuery = useAdminDashboardStats({
    dateDebut: period.dateDebut,
    dateFin: period.dateFin,
  });
  const articlesByCategoryQuery = useArticlesByCategory();
  const stockAlertsQuery = useStockAlerts({ limit: 5 });

  // Queries dépendantes de la période
  const evolutionQuery = useClientEvolution({
    dateDebut: period.dateDebut,
    dateFin: period.dateFin,
    granularite: "DAY",
  });
  const topArticlesQuery = useTopArticles({
    dateDebut: period.dateDebut,
    dateFin: period.dateFin,
    limit: 5,
  });
  const topClientsQuery = useTopClients({
    dateDebut: period.dateDebut,
    dateFin: period.dateFin,
    limit: 5,
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Typography variant="h4" className="font-bold text-slate-800 mb-1">
            Tableau de bord
          </Typography>
          <p className="text-slate-500 text-sm">
            Vue globale de l'activité de l'entreprise
          </p>
        </div>

        {/* Filtres */}
        <DashboardFilters period={period} onChange={setPeriod} />

        {/* KPIs */}
        <DashboardKpiGrid
          data={statsQuery.data}
          isLoading={statsQuery.isLoading}
          isError={statsQuery.isError}
        />

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <ClientEvolutionChart
              data={evolutionQuery.data}
              isLoading={evolutionQuery.isLoading}
              isError={evolutionQuery.isError}
            />
          </div>
          <div className="lg:col-span-1">
            <ArticlesByCategoryChart
              data={articlesByCategoryQuery.data}
              isLoading={articlesByCategoryQuery.isLoading}
              isError={articlesByCategoryQuery.isError}
            />
          </div>
        </div>

        {/* Top Articles + Top Clients */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <TopArticlesTable
            data={topArticlesQuery.data}
            isLoading={topArticlesQuery.isLoading}
            isError={topArticlesQuery.isError}
          />
          <TopClientsTable
            data={topClientsQuery.data}
            isLoading={topClientsQuery.isLoading}
            isError={topClientsQuery.isError}
          />
        </div>

        {/* Alertes Stock */}
        <div className="max-w-2xl">
          <StockAlerts
            data={stockAlertsQuery.data}
            isLoading={stockAlertsQuery.isLoading}
            isError={stockAlertsQuery.isError}
          />
        </div>
      </div>
    </div>
  );
}
