import { api } from "../../../lib/api";

const API_URL = "/admin/client";

export const adminClientApi = {
  getAll: async ({ page = 0, size = 1000 } = {}) => {
    const response = await api.get(API_URL, { params: { page, size } });
    return response.data;
  },

  activate: async (id) => {
    const response = await api.patch(`${API_URL}/${id}/activate`);
    return response.data;
  },

  deactivate: async (id) => {
    const response = await api.patch(`${API_URL}/${id}/desactivate`);
    return response.data;
  },

  post: async (data) => {
    const response = await api.post(API_URL, data);
    return response.data;
  },

  put: async (id, data) => {
    const response = await api.put(`${API_URL}/${id}`, data);
    return response.data;
  },
};
