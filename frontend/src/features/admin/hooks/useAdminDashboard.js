import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "../api/dashboard.api";

export function useAdminDashboardStats({ dateDebut, dateFin }) {
  return useQuery({
    queryKey: ["admin-dashboard-stats", dateDebut, dateFin],
    queryFn: () => dashboardApi.getStats({ dateDebut, dateFin }),
  });
}

export function useClientEvolution({
  dateDebut,
  dateFin,
  granularite = "DAY",
}) {
  return useQuery({
    queryKey: [
      "admin-dashboard-clients-evolution",
      dateDebut,
      dateFin,
      granularite,
    ],
    queryFn: () =>
      dashboardApi.getClientEvolution({ dateDebut, dateFin, granularite }),
    enabled: !!dateDebut && !!dateFin,
  });
}

export function useArticlesByCategory() {
  return useQuery({
    queryKey: ["admin-dashboard-articles-by-category"],
    queryFn: () => dashboardApi.getArticlesByCategory(),
  });
}

export function useTopArticles({ dateDebut, dateFin, limit = 5 }) {
  return useQuery({
    queryKey: ["admin-dashboard-top-articles", dateDebut, dateFin, limit],
    queryFn: () => dashboardApi.getTopArticles({ dateDebut, dateFin, limit }),
    enabled: !!dateDebut && !!dateFin,
  });
}

export function useStockAlerts({ limit = 5 }) {
  return useQuery({
    queryKey: ["admin-dashboard-stock-alerts", limit],
    queryFn: () => dashboardApi.getStockAlerts({ limit }),
  });
}

export function useTopClients({ dateDebut, dateFin, limit = 5 }) {
  return useQuery({
    queryKey: ["admin-dashboard-top-clients", dateDebut, dateFin, limit],
    queryFn: () => dashboardApi.getTopClients({ dateDebut, dateFin, limit }),
    enabled: !!dateDebut && !!dateFin,
  });
}
