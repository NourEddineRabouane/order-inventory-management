import { Box, Button, Card, Typography, IconButton } from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import { useCategories, useDeleteCategory } from "../hooks/useCrudCategorie";
import { useToolsDialogStore } from "../store/toolsDialogStore";
import CategoryDialog from "./CategoryDialog";
import DeleteDialog from "./DeleteDialog";

export default function CategorySection() {
  const { data: categories = [], isLoading } = useCategories();

  const openCreateCategory = useToolsDialogStore(
    (state) => state.openCreateCategory,
  );

  const openEditCategory = useToolsDialogStore(
    (state) => state.openEditCategory,
  );

  const { mutate: deleteCategory } = useDeleteCategory({
    onSuccess: () => closeDeleteDialog(),
  });

  // Props for delete dialog
  const deleteDialogOpen = useToolsDialogStore(
    (state) => state.deleteCategoryDialogOpen,
  );

  const selectedItemId = useToolsDialogStore((state) => state.selectedItemId);

  const openDeleteCategoryDialog = useToolsDialogStore(
    (state) => state.openDeleteCategoryDialog,
  );

  const closeDeleteDialog = useToolsDialogStore(
    (state) => state.closeDeleteDialog,
  );

  return (
    <>
      <Box>
        {/* Header */}
        <Box className="mb-2 flex items-center justify-between">
          <Box>
            <Typography className="text-lg font-bold text-[#111827]">
              Catégories
            </Typography>

            <Typography className="text-[0.85rem] text-gray-500">
              Les catégories utilisées pour les articles
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={openCreateCategory}
            className="rounded-lg normal-case"
          >
            Ajouter
          </Button>
        </Box>

        {/* Content */}
        {isLoading ? (
          <Typography className="text-sm text-gray-500">
            Chargement...
          </Typography>
        ) : (
          <Box
            className="
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
              md:grid-cols-3
            "
          >
            {categories.map((category) => (
              <Card
                key={category.id}
                className="
                  rounded-xl
                  border
                  border-gray-200
                  p-4
                  shadow-none
                "
              >
                <Box className="flex items-center justify-between">
                  <Typography className="font-semibold text-[#111827]">
                    {category.libelle}
                  </Typography>

                  <Box className="flex items-center">
                    <IconButton
                      size="small"
                      onClick={() => openEditCategory(category.id)}
                    >
                      <EditRoundedIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={() => openDeleteCategoryDialog(category.id)}
                    >
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        )}

        <DeleteDialog />
      </Box>

      <CategoryDialog />

      <DeleteDialog
        open={deleteDialogOpen}
        onClose={closeDeleteDialog  }
        onConfirm={() => {
          deleteCategory(selectedItemId);
          closeDeleteDialog();
        }}
        title="Delete category"
        message="Are you sure you want to delete this category?"
      />
    </>
  );
}
