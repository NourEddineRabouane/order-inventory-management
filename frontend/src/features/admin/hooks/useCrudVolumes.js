import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { volumeApi } from "../api/volume.api";

export function useVolumes() {
  return useQuery({
    queryKey: ["volumes"],
    queryFn: volumeApi.getAll,
  });
}

export function useVolume({ id }) {
  return useQuery({
    queryKey: ["volumes", id],
    queryFn: () => volumeApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateVolume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: volumeApi.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["volumes"],
      });
    },
  });
}

export function useUpdateVolume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => volumeApi.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["volumes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["volumes", variables.id],
      });
    },
  });
}

export function useDeleteVolume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: volumeApi.delete,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["volumes"],
      });
    },
  });
}
