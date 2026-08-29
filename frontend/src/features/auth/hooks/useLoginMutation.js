// hooks/useLoginMutation.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../lib/api";
import { AUTH_USER_KEY } from "./useAuthUser";

export default function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials) =>
      api.post("/auth/login", credentials).then((res) => res.data),

    onSuccess: (body) => {
      // Store the user data when the clients get logged
      if (body?.user) queryClient.setQueriesData(AUTH_USER_KEY, body.user);
    },
  });
}
