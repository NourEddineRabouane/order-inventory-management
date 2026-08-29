// src/hooks/useNotificationSocket.js
import { useEffect, useRef } from "react";
import { createNotificationClient } from "../lib/notificationSocket";
import { useNotificationsStore } from "../stores/notification.store";

/**
 * À appeler UNE SEULE FOIS, au niveau racine de l'app (ex: dans App.jsx
 * ou un layout authentifié), pas dans chaque composant qui affiche des
 * notifications — sinon vous ouvrez une connexion socket par composant monté.
 *
 * isAuthenticated : ne connectez le socket que si l'utilisateur est loggé
 * (le cookie "token" doit exister, sinon le handshake sera refusé côté back).
 */
export function useNotificationSocket(isAuthenticated) {
  const addNotification = useNotificationsStore((s) => s.addNotification);
  const setConnected = useNotificationsStore((s) => s.setConnected);
  const clientRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) return;

    const client = createNotificationClient({
      onNotification: addNotification,
      onConnect: () => setConnected(true),
      onError: () => setConnected(false),
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
      clientRef.current = null;
      setConnected(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);
}
