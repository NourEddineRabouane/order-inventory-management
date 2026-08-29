import { create } from "zustand";

export const useToolsDialogStore = create((set) => ({
  categoryDialogOpen: false,
  volumeDialogOpen: false,
  packagingDialogOpen: false,

  selectedCategoryId: null,
  selectedVolumeId: null,
  selectedPackagingId: null,

  openCreateCategory: () =>
    set({
      categoryDialogOpen: true,
      selectedCategoryId: null,
    }),

  openEditCategory: (id) =>
    set({
      categoryDialogOpen: true,
      selectedCategoryId: id,
    }),

  closeCategory: () =>
    set({
      categoryDialogOpen: false,
      selectedCategoryId: null,
    }),

  openCreateVolume: () =>
    set({
      volumeDialogOpen: true,
      selectedVolumeId: null,
    }),

  openEditVolume: (id) =>
    set({
      volumeDialogOpen: true,
      selectedVolumeId: id,
    }),

  closeVolume: () =>
    set({
      volumeDialogOpen: false,
      selectedVolumeId: null,
    }),

  openCreatePackaging: () =>
    set({
      packagingDialogOpen: true,
      selectedPackagingId: null,
    }),

  openEditPackaging: (id) =>
    set({
      packagingDialogOpen: true,
      selectedPackagingId: id,
    }),

  closePackaging: () =>
    set({
      packagingDialogOpen: false,
      selectedPackagingId: null,
    }),

  // Delete Dialog
  deleteCategoryDialogOpen: false,
  deleteVolumeDialogOpen: false,
  deletePackagingDialogOpen: false,

  selectedItemId: null,

  openDeleteCategoryDialog: (id) => {
    set({
      deleteCategoryDialogOpen: true,
      selectedItemId: id,
    });
  },

  openDeleteVolumeDialog: (id) => {
    set({
      deleteVolumeDialogOpen: true,
      selectedItemId: id,
    });
  },

  openDeletePackagingDialog: (id) => {
    set({
      deletePackagingDialogOpen: true,
      selectedItemId: id,
    });
  },

  closeDeleteDialog: () =>
    set({
      deleteCategoryDialogOpen: false,
      deleteVolumeDialogOpen: false,
      deletePackagingDialogOpen: false,
      selectedItemId: null,
    }),
}));
