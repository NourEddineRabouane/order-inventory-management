import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { packagingApi } from "../api/packagin.api";

export function usePackagings() {
  return useQuery({
    queryKey: ["packagings"],
    queryFn: packagingApi.getAll,
  });
}

export function usePackaging({ id }) {
  return useQuery({
    queryKey: ["packagings", id],
    queryFn: () => packagingApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreatePackaging() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: packagingApi.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["packagings"],
      });
    },
  });
}

export function useUpdatePackaging() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => packagingApi.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["packagings"],
      });

      queryClient.invalidateQueries({
        queryKey: ["packagings", variables.id],
      });
    },
  });
}

export function useDeletePackaging() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => packagingApi.delete(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["packagings"],
      });
    },
  });
}
