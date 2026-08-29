import { api } from "../lib/api";

export const notificationApi = {
  getAll: ({ page = 0, size = 20 } = {}) =>
    api.get("/notifications", { params: { page, size } }).then((r) => r.data),

  markAsRead: (id) => api.patch(`/notifications/${id}/lue`).then((r) => r.data),

  markAllAsRead: () =>
    api.patch("/notifications/lue-toutes").then((r) => r.data),
};
