import { create } from "zustand";

export const useArticleDialogStore = create((set) => ({
  // ── Dialog states ─────────────────────────────
  createOpen: false,
  updateOpen: false,
  deleteOpen: false,

  // ── Selected article ─────
  selectedArticleId: null,

  // ── Actions: Create ──────────────────────────
  openCreate: () => set({ createOpen: true }),
  closeCreate: () => set({ createOpen: false }),

  // ── Actions: Update ──────────────────────────
  openUpdate: (articleId) =>
    set({
      updateOpen: true,
      selectedArticleId: articleId,
    }),
  closeUpdate: () =>
    set({
      updateOpen: false,
      selectedArticleId: null,
    }),

  // ── Actions: Delete ──────────────────────────
  openDelete: (articleId) =>
    set({
      deleteOpen: true,
      selectedArticleId: articleId,
    }),
  closeDelete: () =>
    set({
      deleteOpen: false,
      selectedArticleId: null,
    }),

  // ── Reset everything ─────────────────────────
  resetDialogs: () =>
    set({
      createOpen: false,
      updateOpen: false,
      deleteOpen: false,
      selectedArticleId: null,
    }),
}));
