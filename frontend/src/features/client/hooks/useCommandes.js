import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { commandeApi } from "../api/commande.api";
// {
//     "parStatus": [
//         {
//             "status": "EN_ATTENTE",
//             "total": 2
//         },
//         {
//             "status": "VALIDEE",
//             "total": 1
//         }
//     ],
//     "globales": {
//         "montantTotal": 211.0,
//         "panierMoyen": 70.33333333333333,
//         "totalCommandes": 3
//     },
//     "topArticles": [
//         {
//             "libelle": "Hawai",
//             "quantiteTotale": 3
//         },
//         {
//             "libelle": "Coca-Cola Original",
//             "quantiteTotale": 2
//         }
//     ]
// }
export function useMyCommandes({ page = 0, size = 10, search, statut }) {
  return useQuery({
    queryKey: ["my-commandes", page, size, search, statut],

    queryFn: () =>
      commandeApi.getMyCommandes({
        page,
        size,
        search,
        status: statut,
      }),
  });
}

export function useMyCommande({ id }) {
  return useQuery({
    queryKey: ["my-commande", id],

    queryFn: () => commandeApi.getMyCommandeById(id),

    enabled: !!id,
  });
}

export function useCreateCommande() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: commandeApi.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-commandes"],
      });
    },

    onError: (error) => {
      console.error("Erreur création commande:", error);
    },
  });
}

export function useStats() {
  return useQuery({
    queryKey: ["commande-stats"],
    queryFn: () => commandeApi.getStats(),
  });
}

export function useCommandeHistorique(commandeId) {
  return useQuery({
    queryKey: ["commande-historique", commandeId],
    queryFn: () => commandeApi.getCommandeHistorique(commandeId),
    enabled: !!commandeId,
  });
}

export function useCancelCommande() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commandeId, motif }) =>
      commandeApi.cancelCommande(commandeId, motif),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-commandes"],
      });
    },
  });
}

export function useGetInvoice(commandeId) {
  return useQuery({
    queryKey: ["invoice", commandeId],
    queryFn: () => commandeApi.getInvoice(commandeId),
    enabled: !!commandeId,
  });
}
