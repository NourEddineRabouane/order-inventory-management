
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const WS_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/ws`;

/**
 * Un seul client partagé pour toute l'app — pas un client par composant.
 * withCredentials: true est OBLIGATOIRE pour que le cookie "token" (httpOnly)
 * parte avec la requête de handshake, exactement comme vos appels REST.
 */
export function createNotificationClient({
  onNotification,
  onConnect,
  onError,
}) {
  const client = new Client({
    webSocketFactory: () =>
      new SockJS(WS_URL, null, {
        transportOptions: { xhrStreaming: { withCredentials: true } },
        withCredentials: true,
      }),

    reconnectDelay: 5000, // reconnexion auto toutes les 5s si la connexion tombe
    heartbeatIncoming: 10000,
    heartbeatOutgoing: 10000,

    onConnect: () => {
      // /user/queue/notifications — le préfixe /user est résolu côté serveur
      // vers la session de CE user précisément (grâce au Principal posé par
      // votre CustomHandshakeHandler), pas un broadcast global.
      client.subscribe("/user/queue/notifications", (message) => {
        try {
          const notification = JSON.parse(message.body);
          onNotification?.(notification);
        } catch (e) {
          console.error("Notification illisible :", e);
        }
      });

      onConnect?.();
    },

    onStompError: (frame) => {
      console.error("Erreur STOMP :", frame.headers?.message);
      onError?.(frame);
    },

    onWebSocketClose: () => {
      // reconnectDelay gère déjà la reconnexion, rien à faire ici
    },
  });

  return client;
}
