import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminClientApi } from "../api/client.api";

export function useCreateClient(options = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => adminClientApi.post(data).then((r) => r.data),

    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: ["clients"],
      });

      options.onSuccess?.(...args);
    },

    onError: options.onError,
  });
}

export function useUpdateClient(options = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...data }) =>
      adminClientApi.put(id, data).then((r) => r.data),

    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: ["clients"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["client"],
      });

      options.onSuccess?.(...args);
    },

    onError: options.onError,
  });
}

export function useActivateClient(options = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => adminClientApi.activate(id),

    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: ["clients"],
      });

      options.onSuccess?.(...args);
    },

    onError: options.onError,
  });
}

export function useDeactivateClient(options = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => adminClientApi.deactivate(id),

    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({
        queryKey: ["clients"],
      });

      options.onSuccess?.(...args);
    },

    onError: options.onError,
  });
}
