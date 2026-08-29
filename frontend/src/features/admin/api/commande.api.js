import { api } from "../../../lib/api";

const API_URL = "/admin/commandes";

export const adminCommandeApi = {
  /**
   * Récupère la liste paginée des commandes avec filtres.
   * Spring Page : { content, totalPages, totalElements, number, size }
   */
  getAll: async ({
    page = 0,
    size = 10,
    sort = "dateCreation,desc",
    status,
    clientId,
    nomSociete,
    emailClient,
    dateDebut,
    dateFin,
    commandeReference,
  } = {}) => {
    const response = await api.get(API_URL, {
      params: {
        page,
        size,
        sort,
        status,
        clientId,
        nomSociete,
        emailClient,
        dateDebut,
        dateFin,
        commandeReference,
      },
    });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
  },

  validate: async (id) => {
    const response = await api.patch(`${API_URL}/${id}/validate`);
    return response.data;
  },

  cancel: async ({ id, motif }) => {
    const response = await api.patch(`${API_URL}/${id}/cancel`, { motif });
    return response.data;
  },

  /**
   * ⚠️ Nécessite un endpoint backend dédié.
   * Si absent, ce hook retournera une erreur 404.
   */
  getStats: async () => {
    const response = await api.get(`${API_URL}/stats`);
    return response.data;
  },

  // 🆕 Endpoint d'historique
  getHistorique: async (id) => {
    const response = await api.get(`/admin/commandes/${id}/historique`);
    return response.data;
  },
};
