import { create } from "zustand";

export const useNotificationsStore = create((set) => ({
  notifications: [],
  unreadCount: 0,
  connected: false,
  hydrated: false, // true une fois le fetch initial (historique) chargé

  // Peuplé au montage de l'app via GET /api/notifications — remplace tout,
  // ne pas confondre avec addNotification (qui préfixe une nouvelle notif).
  setInitial: (notifications) =>
    set({
      notifications,
      unreadCount: notifications?.filter((n) => !n.lue).length,
      hydrated: true,
    }),

  // Une nouvelle notif arrivée en live par le socket
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + (notification.lue ? 0 : 1),
    })),

  markAsRead: (id) =>
    set((state) => {
      const cible = state.notifications.find((n) => n.id === id);
      if (!cible || cible.lue) return state; // déjà lue, rien à faire
      return {
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, lue: true } : n
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };
    }),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, lue: true })),
      unreadCount: 0,
    })),

  setConnected: (connected) => set({ connected }),
}));
