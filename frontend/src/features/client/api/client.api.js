import { api } from "../../../lib/api";

export const clientApi = {
  getProfile: async () => {
    const res = await api.get("/client/profile");
    return res?.data;
  },

  updateProfile: async (data) => {
    const res = await api.patch("/client/profile", data);
    return res;
  },
};
