import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";

export const AUTH_USER_KEY = ["auth", "user"];

export default function useAuthUser() {
  return useQuery({
    queryKey: AUTH_USER_KEY,
    queryFn: () =>
      api
        .get("/auth/me")
        .then((res) => res.data)
        .catch((err) => {
          if (err.response?.status === 401 || err.response?.status === 403) {
            return null; // not logged in, not an error
          }
          throw err;
        }),
    retry: false,
    staleTime: Infinity,
  });
}
