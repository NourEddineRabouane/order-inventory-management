import { api } from "../../../lib/api";
import { format } from "date-fns";
const BASE_URL = "/admin/dashboard";

/**
 * Formate une date JS en YYYY-MM-DD pour Spring.
 */
// function fmtDate(date) {
//   if (!date) return undefined;
//   if (typeof date === "string" && date.includes("T")) return date.split("T")[0];
//   if (date instanceof Date) return date.toISOString().split("T")[0];
//   return date;
// }

function fmtDate(date) {
  if (!date) return undefined;
  return format(new Date(date), "yyyy-MM-dd");
}

export const dashboardApi = {
  getStats: async ({ dateDebut, dateFin } = {}) => {
    const response = await api.get(`${BASE_URL}/stats`, {
      params: {
        dateDebut: fmtDate(dateDebut),
        dateFin: fmtDate(dateFin),
      },
    });
    return response.data;
  },

  getClientEvolution: async ({ dateDebut, dateFin, granularite = "DAY" }) => {
    const response = await api.get(`${BASE_URL}/clients-evolution`, {
      params: {
        dateDebut: fmtDate(dateDebut),
        dateFin: fmtDate(dateFin),
        granularite,
      },
    });
    return response.data;
  },

  getArticlesByCategory: async () => {
    const response = await api.get(`${BASE_URL}/articles-by-category`);
    return response.data;
  },

  getTopArticles: async ({ dateDebut, dateFin, limit = 5 }) => {
    const response = await api.get(`${BASE_URL}/top-articles`, {
      params: {
        dateDebut: fmtDate(dateDebut),
        dateFin: fmtDate(dateFin),
        limit,
      },
    });
    return response.data;
  },

  getStockAlerts: async ({ limit = 5 }) => {
    const response = await api.get(`${BASE_URL}/stock-alerts`, {
      params: { limit },
    });
    return response.data;
  },

  getTopClients: async ({ dateDebut, dateFin, limit = 5 }) => {
    const response = await api.get(`${BASE_URL}/top-clients`, {
      params: {
        dateDebut: fmtDate(dateDebut),
        dateFin: fmtDate(dateFin),
        limit,
      },
    });
    return response.data;
  },
};
