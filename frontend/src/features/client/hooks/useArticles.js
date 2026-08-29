import { useQuery } from "@tanstack/react-query";

import { articleApi } from "../api/article.api";

export function useCatalogueArticles({ filters = {}, page = 1, size = 12 }) {
  return useQuery({
    queryKey: ["catalogue-articles", filters, page, size],

    queryFn: () =>
      articleApi.getAll({
        ...filters,
        page,
        size,
      }),

    placeholderData: (previousData) => previousData,
  });
}

export function useCatalogueArticle({ id }) {
  return useQuery({
    queryKey: ["catalogue-article", id],

    queryFn: () => articleApi.getById(id),

    enabled: !!id,
  });
}
