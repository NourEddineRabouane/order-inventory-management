import { create } from "zustand";

const initialFilters = {
  status: undefined,
  commandeReference: undefined,
  nomSociete: undefined,
  emailClient: undefined,
  dateDebut: undefined,
  dateFin: undefined,
};

const initialConfirmDialog = {
  open: false,
  type: null,
  id: null,
  reference: null,
};

export const useCommandeStore = create((set) => ({
  // ─── États ───
  page: 1,
  pageSize: 10,
  selectedCommandeId: null,
  detailOpen: false,
  processingId: null,
  motif: "",
  filters: initialFilters,
  confirmDialog: initialConfirmDialog,

  // ─── Actions Pagination & Filtres ───
  setPage: (page) => set({ page }),

  setFilterChange: (partial) =>
    set((state) => ({
      filters: { ...state.filters, ...partial },
      page: 1, // Réinitialiser à la 1ère page lors d'un filtrage
    })),

  resetFilters: () =>
    set({
      filters: initialFilters,
      page: 1,
    }),

  // ─── Actions Motif & Processing ───
  setMotif: (motif) => set({ motif }),
  setProcessingId: (id) => set({ processingId: id }),

  // ─── Actions Modale Détails ───
  openDetail: (id) =>
    set({
      selectedCommandeId: id,
      detailOpen: true,
    }),

  closeDetail: () =>
    set({
      detailOpen: false,
    }),

  // ─── Actions Modale Confirmation ───
  openConfirm: (type, id, reference = null) =>
    set({
      confirmDialog: { open: true, type, id, reference },
      motif: "",
    }),

  closeConfirm: () =>
    set({
      confirmDialog: initialConfirmDialog,
      motif: "",
    }),
}));
