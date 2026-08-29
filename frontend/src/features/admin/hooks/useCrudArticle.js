import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { articleApi } from "../api/article.api";
// Pour l'admin
export function useArticles({ filters, page, size }) {
  return useQuery({
    queryKey: ["articles", filters, page, size],
    queryFn: () => articleApi.getAll({ ...filters, page, size }),
  });
}

export function useArticle({ id }) {
  return useQuery({
    queryKey: ["articles", id],
    queryFn: () => articleApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: articleApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
    },
    onError: (error) => {
      console.error(error);
    },
  });
}

export function useUpdateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, article, images }) =>
      articleApi.update(id, article, images),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });

      queryClient.invalidateQueries({
        queryKey: ["article", variables.id],
      });
    },

    onError: (error) => {
      console.error("Erreur lors de la modification :", error);
    },
  });
}

export function useDeleteArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: articleApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
    },
  });
}

export function useDeleteArticleImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ articleId, imageId }) =>
      articleApi.deleteImage(articleId, imageId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["article", variables.articleId],
      });
    },
  });
}
