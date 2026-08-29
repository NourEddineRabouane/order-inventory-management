import { useMutation, useQuery } from "@tanstack/react-query";
import { commandeApi } from "../api/commande.api";

export function useMyCommandes({ page = 0, size = 10 }) {
  return useQuery({
    queryKey: ["my-commandes", page, size],

    queryFn: () =>
      commandeApi.getMyCommandes({
        page,
        size,
      }),
  });
}

export function useCreateCommande() {
  return useMutation({
    mutationFn: commandeApi.create,
  });
}
