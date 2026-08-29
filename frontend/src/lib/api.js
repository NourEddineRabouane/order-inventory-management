import axios from "axios";
import { queryClient } from "./queryClient";
import { AUTH_USER_KEY } from "../features/auth/hooks/useAuthUser";

export const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      queryClient.setQueryData(AUTH_USER_KEY, null);
    }
    return Promise.reject(err);
  },
);
