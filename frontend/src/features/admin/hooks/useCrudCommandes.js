import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminCommandeApi } from "../api/commande.api";
import { adminClientApi } from "../api/client.api";

export function useAdminCommandes({
  page = 0,
  size = 10,
  sort = "dateCreation,desc",
  status,
  clientId,
  nomSociete,
  emailClient,
  dateDebut,
  dateFin,
  commandeReference,
}) {
  return useQuery({
    queryKey: [
      "admin-commandes",
      {
        page,
        size,
        sort,
        status,
        clientId,
        nomSociete,
        emailClient,
        dateDebut,
        dateFin,
        commandeReference,
      },
    ],
    queryFn: () =>
      adminCommandeApi.getAll({
        page,
        size,
        sort,
        status,
        clientId,
        nomSociete,
        emailClient,
        dateDebut,
        dateFin,
        commandeReference,
      }),
    keepPreviousData: true,
  });
}

export function useAdminCommande(id) {
  return useQuery({
    queryKey: ["admin-commande", id],
    queryFn: () => adminCommandeApi.getById(id),
    enabled: !!id,
  });
}

// export function useValidateCommande() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (id) => adminCommandeApi.validate(id),
//     onSuccess: (_, id) => {
//       queryClient.invalidateQueries({ queryKey: ["admin-commandes"] });
//       queryClient.invalidateQueries({ queryKey: ["admin-commande", id] });
//       queryClient.invalidateQueries({ queryKey: ["commande-stats"] });
//     },
//   });
// }

// export function useCancelCommande() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: ({ id, motif }) => adminCommandeApi.cancel({ id, motif }),
//     onSuccess: (_, id) => {
//       queryClient.invalidateQueries({ queryKey: ["admin-commandes"] });
//       queryClient.invalidateQueries({ queryKey: ["admin-commande", id] });
//       queryClient.invalidateQueries({ queryKey: ["commande-stats"] });
//     },
//   });
// }

/**
 * ⚠️ Nécessite que le backend expose GET /admin/commandes/stats
 * Retour attendu : { total, enAttente, validees, annulees, chiffreAffaires }
 */
export function useCommandeStats() {
  return useQuery({
    queryKey: ["commande-stats"],
    queryFn: () => adminCommandeApi.getStats(),
    retry: 1,
  });
}

export function useAdminClients() {
  return useQuery({
    queryKey: ["admin-clients"],
    queryFn: () => adminClientApi.getAll({ size: 1000 }),
  });
}

export function useDeleteCommande() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => adminCommandeApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-commandes"] });
    },
  });
}

// 🆕 Hook pour récupérer l'historique de traçabilité
export function useCommandeHistorique(id) {
  return useQuery({
    queryKey: ["admin-commande-historique", id],
    queryFn: () => adminCommandeApi.getHistorique(id),
    enabled: !!id,
  });
}

export function useValidateCommande() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => adminCommandeApi.validate(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["admin-commandes"] });
      queryClient.invalidateQueries({ queryKey: ["admin-commande", id] });
      queryClient.invalidateQueries({
        queryKey: ["admin-commande-historique", id],
      });
      queryClient.invalidateQueries({ queryKey: ["commande-stats"] });
    },
  });
}

export function useCancelCommande() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, motif }) => adminCommandeApi.cancel({ id, motif }),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["admin-commandes"] });
      queryClient.invalidateQueries({ queryKey: ["admin-commande", id] });
      queryClient.invalidateQueries({
        queryKey: ["admin-commande-historique", id],
      });
      queryClient.invalidateQueries({ queryKey: ["commande-stats"] });
    },
  });
}
