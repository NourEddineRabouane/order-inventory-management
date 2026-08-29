import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "./notification.api";
import { useNotificationsStore } from "../stores/notification.store";

/**
 * Charge l'historique une seule fois (React Query dédupe déjà les appels
 * concurrents sur la même clé), puis pousse le résultat dans le store.
 * Le socket ne pousse que le "temps réel" — sans cet appel, un utilisateur
 * qui recharge la page perd tout ce qui est arrivé avant sa connexion.
 */
export function useNotificationsInit() {
  const setInitial = useNotificationsStore((s) => s.setInitial);
  const hydrated = useNotificationsStore((s) => s.hydrated);

  const { data, isSuccess } = useQuery({
    queryKey: ["notifications", "initial"],
    queryFn: () => notificationApi.getAll({ page: 0, size: 20 }),
    enabled: !hydrated, // inutile de refetch si déjà hydraté (ex: remount)
    staleTime: 60_000,
  });

  useEffect(() => {
    if (isSuccess && data) {
      setInitial(data.content ?? data);
    }
  }, [isSuccess, data, setInitial]);
}

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();
  const markAsRead = useNotificationsStore((s) => s.markAsRead);

  return useMutation({
    mutationFn: notificationApi.markAsRead,
    onMutate: (id) => {
      // optimiste : réactivité immédiate au clic, pas d'attente réseau
      markAsRead(id);
    },
    onError: (error, id) => {
      console.error(`Impossible de marquer la notification ${id} comme lue :`, error);
      queryClient.invalidateQueries({ queryKey: ["notifications"] }); // resynchronise en cas d'échec
    },
  });
}

export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();
  const markAllAsRead = useNotificationsStore((s) => s.markAllAsRead);

  return useMutation({
    mutationFn: notificationApi.markAllAsRead,
    onMutate: () => {
      markAllAsRead();
    },
    onError: (error) => {
      console.error("Impossible de marquer toutes les notifications comme lues :", error);
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
