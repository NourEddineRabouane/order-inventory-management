import { api } from "../../../lib/api";

export const categoryApi = {
  getAll: () =>
    api.get("/admin/categories").then((response) => response.data),

  getById: (id) =>
    api.get(`/admin/categories/${id}`).then((response) => response.data),

  create: (data) =>
    api.post("/admin/categories", data).then((response) => response.data),

  update: (id, data) =>
    api.put(`/admin/categories/${id}`, data).then((response) => response.data),

  delete: (id) =>
    api.delete(`/admin/categories/${id}`),
};
