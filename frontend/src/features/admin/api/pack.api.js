import { api } from "../../../lib/api";

export const packApi = {
  getAll: async () => {
    const response = await api.get("/admin/packs");
    return response.data;
  },

  create: async ({ pack, articleId }) => {
    const response = await api.post(`/admin/packs/article/${articleId}`, pack);
    return response.data;
  },

  update: async ({ articleId, packId, pack }) => {
    const response = await api.put(
      `/admin/packs/${packId}/article/${articleId}`,
      pack,
    );
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/admin/packs/${id}`);
    return response.data;
  },
};
