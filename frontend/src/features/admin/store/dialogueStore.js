import { create } from "zustand";

export const useDialogStore = create((set) => ({
  // ── Dialog states ─────────────────────────────
  createOpen: false,
  updateOpen: false,
  deleteOpen: false,

  // ── Selected client (for update & delete) ─────
  selectedClientId: null,

  // ── Actions: Create ──────────────────────────
  openCreate: () => set({ createOpen: true }),
  closeCreate: () => set({ createOpen: false }),

  // ── Actions: Update ──────────────────────────
  openUpdate: (clientId) =>
    set({
      updateOpen: true,
      selectedClientId: clientId,
    }),
  closeUpdate: () =>
    set({
      updateOpen: false,
      selectedClientId: null,
    }),

  // ── Actions: Delete ──────────────────────────
  openDelete: (client) =>
    set({
      deleteOpen: true,
      selectedClientId: client,
    }),
  closeDelete: () =>
    set({
      deleteOpen: false,
      selectedClientId: null,
    }),

  // ── Reset everything ─────────────────────────
  resetDialogs: () =>
    set({
      createOpen: false,
      updateOpen: false,
      deleteOpen: false,
      selectedClientId: null,
    }),
}));
