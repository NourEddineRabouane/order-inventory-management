import { api } from "../../../lib/api";

export const filterApi = {
  getAll: async () => {
    const response = await api.get("/client/filters");
    return response.data;
  },
};
