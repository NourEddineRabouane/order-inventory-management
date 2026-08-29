import { api } from "../../../lib/api";

export const articleApi = {
  create: async ({ article, images }) => {
    const formData = new FormData();

    formData.append(
      "article",
      new Blob([JSON.stringify(article)], { type: "application/json" }),
    );

    images.forEach((image) => {
      formData.append("images", image);
    });

    const response = await api.post("/admin/articles", formData);

    return response.data;
  },

  getAll: async (filters) => {
    const response = await api.get("/admin/articles", { params: filters });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/admin/articles/${id}`);
    return response.data;
  },

  // update article
  update: async (id, article, images) => {
    const formData = new FormData();

    formData.append(
      "article",
      new Blob([JSON.stringify(article)], { type: "application/json" }),
    );

    images.forEach((image) => {
      formData.append("images", image);
    });

    const response = await api.put(`/admin/articles/${id}`, formData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/admin/articles/${id}`);
    return response.data;
  },

  deleteImage: async (articleId, imageId) => {
    const response = await api.delete(
      `/admin/articles/${articleId}/image/${imageId}`,
    );

    return response.data;
  },
};
