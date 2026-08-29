import { api } from "@/lib/api";

export const packagingApi = {
  getAll: () =>
    api.get("/admin/packagings").then((response) => response.data),

  getById: (id) =>
    api.get(`/admin/packagings/${id}`).then((response) => response.data),

  create: (data) =>
    api.post("/admin/packagings", data).then((response) => response.data),

  update: (id, data) =>
    api.put(`/admin/packagings/${id}`, data).then((response) => response.data),

  delete: (id) =>
    api.delete(`/admin/packagings/${id}`),
};
