import { create } from "zustand";

export const useExportStore = create((set) => ({
  // exportArticleOpen
  exportArticleOpen: false,
  openExportArticle: () => set({ exportArticleOpen: true }),
  closeExportArticle: () => set({ exportArticleOpen: false }),

  // exportClientsOpen
  exportClientsOpen: false,
  openExportClients: () => set({ exportClientsOpen: true }),
  closeExportClients: () => set({ exportClientsOpen: false }),
}));
