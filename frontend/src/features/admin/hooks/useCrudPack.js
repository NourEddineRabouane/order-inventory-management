import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { packApi } from "../api/pack.api";

export function useCreatePack({ articleId }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ pack }) => packApi.create({ pack, articleId }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["articles", articleId],
      });
    },
    onError: (error) => {
      console.error(error);
    },
  });
}

export const useUpdatePack = ({ articleId }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ packId, pack }) =>
      packApi.update({ articleId, packId, pack }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles", articleId] });
    },
  });
};

export const useDeletePack = ({ articleId }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (packId) => packApi.delete(`${packId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles", articleId] });
    },
  });
};
