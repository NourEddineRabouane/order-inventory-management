import { Box, Button, Card, Typography, IconButton } from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import { useToolsDialogStore } from "../store/toolsDialogStore";

import { useDeletePackaging, usePackagings } from "../hooks/useCrudPackaging";
import PackagingDialog from "./PackagingDialog";
import DeleteDialog from "./DeleteDialog";

const PackagingSection = () => {
  const { data: packagings = [], isLoading } = usePackagings();

  const openCreatePackaging = useToolsDialogStore(
    (state) => state.openCreatePackaging,
  );

  const openEditPackaging = useToolsDialogStore(
    (state) => state.openEditPackaging,
  );

  // Props for delete dialog
  const { mutate: deletePackaging } = useDeletePackaging({
    onSuccess: () => {
      closeDeleteDialog();
    },
  });

  const deleteDialogOpen = useToolsDialogStore(
    (state) => state.deletePackagingDialogOpen,
  );

  const selectedItemId = useToolsDialogStore((state) => state.selectedItemId);

  const openDeletePackagingDialog = useToolsDialogStore(
    (state) => state.openDeletePackagingDialog,
  );

  const closeDeleteDialog = useToolsDialogStore(
    (state) => state.closeDeleteDialog,
  );
  console.log(selectedItemId);
  return (
    <>
      <Box>
        {/* Header */}
        <Box className="mb-2 flex items-center justify-between">
          <Box>
            <Typography className="text-lg font-bold text-[#111827]">
              Packaging
            </Typography>

            <Typography className="text-[0.85rem] text-gray-500">
              Les packaging utilisées pour les articles
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={openCreatePackaging}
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
            {packagings.map((packaging) => (
              <Card
                key={packaging.id}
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
                    {packaging.libelle}
                  </Typography>

                  <Box className="flex items-center">
                    <IconButton
                      size="small"
                      onClick={() => openEditPackaging(packaging.id)}
                    >
                      <EditRoundedIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={() => openDeletePackagingDialog(packaging.id)}
                    >
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        )}
      </Box>

      <PackagingDialog />

      <DeleteDialog
        open={deleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={() => {
          deletePackaging(selectedItemId);
          closeDeleteDialog();
        }}
        title="Delete Packaging"
        description="Are you sure you want to delete this packaging?"
      />
    </>
  );
};

export default PackagingSection;
