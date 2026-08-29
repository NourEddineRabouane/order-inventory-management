import { api } from "../../../lib/api";

const API_URL = "/client/commandes";

export const commandeApi = {
  getMyCommandes: async ({ page = 0, size = 10, search, status } = {}) => {
    const response = await api.get(`${API_URL}`, {
      params: {
        page,
        size,
        search,
        status,
      },
    });

    return response.data;
  },

  getMyCommandeById: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);

    return response.data;
  },

  create: async (commande) => {
    // { packId, quantite}
    const payload = JSON.stringify({ lignes: commande });
    const response = await api.post(API_URL, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  },

  getStats: async () => {
    const response = await api.get(`${API_URL}/stats`);
    return response.data;
  },

  getCommandeHistorique: async (commandeId) => {
    const response = await api.get(`${API_URL}/${commandeId}/historique`);
    return response.data;
  },

  cancelCommande: async (commandeId, motif) => {
    const response = await api.patch(`${API_URL}/${commandeId}/cancel`, {
      motif,
    });
    return response.data;
  },

  getInvoice: async (commandeId) => {
    const response = await api.get(`${API_URL}/${commandeId}/facture`, {
      responseType: "blob",
    });
    return response.data;
  },
};
