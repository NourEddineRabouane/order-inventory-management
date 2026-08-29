import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "../api/client.api";

export const useClient = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: () => clientApi.getProfile(),
  });
};

export const useUpdateClientProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => clientApi.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};
