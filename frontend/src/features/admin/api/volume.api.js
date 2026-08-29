import { api } from "@/lib/api";

export const volumeApi = {
  getAll: () => api.get("/admin/volumes").then((response) => response.data),

  getById: (id) =>
    api.get(`/admin/volumes/${id}`).then((response) => response.data),

  create: (data) =>
    api.post("/admin/volumes", data).then((response) => response.data),

  update: (id, data) =>
    api.put(`/admin/volumes/${id}`, data).then((response) => response.data),

  delete: (id) => api.delete(`/admin/volumes/${id}`),
};
