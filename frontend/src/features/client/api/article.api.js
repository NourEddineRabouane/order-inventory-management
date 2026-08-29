import { api } from "../../../lib/api";

export const articleApi = {
  getAll: async ({
    page = 1,
    size = 12,
    search,
    categorieId,
    packagingId,
    volumeId,
  } = {}) => {
    const params = {
      page,
      size,
    };

    if (search) {
      params.search = search;
    }

    if (categorieId) {
      params.categorieId = categorieId;
    }

    if (packagingId) {
      params.packagingId = packagingId;
    }

    if (volumeId) {
      params.volumeId = volumeId;
    }

    const response = await api.get("/client/articles", {
      params,
    });

    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/client/articles/${id}`);

    return response.data;
  },

};
