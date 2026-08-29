import { Box, Button, Card, IconButton, Typography } from "@mui/material";
import { useDeleteVolume, useVolumes } from "../hooks/useCrudVolumes";
import { useToolsDialogStore } from "../store/toolsDialogStore";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import VolumeDialog from "./VolumeDialog";
import DeleteDialog from "./DeleteDialog";

export default function VolumeSection() {
  const { data: volumes = [], isLoading } = useVolumes();
  const openCreateVolume = useToolsDialogStore(
    (state) => state.openCreateVolume,
  );

  const openEditVolume = useToolsDialogStore((state) => state.openEditVolume);

  const { mutate: deleteVolume } = useDeleteVolume({
    onSuccess: () => closeDeleteDialog(),
  });
  // Props for delete dialog
  const deleteVolumeDialogOpen = useToolsDialogStore(
    (state) => state.deleteVolumeDialogOpen,
  );

  const selectedItemId = useToolsDialogStore((state) => state.selectedItemId);

  const openDeleteVolumeDialog = useToolsDialogStore(
    (state) => state.openDeleteVolumeDialog,
  );

  const closeDeleteDialog = useToolsDialogStore(
    (state) => state.closeDeleteDialog,
  );
  return (
    <>
      <Box>
        <Box className="flex mb-2 items-center justify-between">
          <Box>
            <Typography className="text-lg font-bold text-[#111827]">
              Volumes
            </Typography>
            <Typography className="text-sm text-gray-500">
              Gérer les volumes
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={openCreateVolume}
            className="rounded-lg normal-case"
          >
            Ajouter
          </Button>
        </Box>

        {isLoading ? (
          <Typography className="text-sm text-gray-500">
            Chargement...
          </Typography>
        ) : (
          <Box className="grid grid-cols-1 gap-4  sm:grid-cols-2 md:grid-cols-3">
            {volumes.map((volume) => (
              <Card
                key={volume.id}
                className=" rounded-xl border   border-gray-200 p-4 shadow-none"
              >
                <Box className="flex items-center justify-between">
                  <Typography className="font-semibold text-[#111827]">
                    {volume?.value}
                  </Typography>
                  <Typography className="text-sm text-gray-500">
                    {volume?.unitee}
                  </Typography>

                  <Box className="flex items-center">
                    <IconButton
                      size="small"
                      onClick={() => openEditVolume(volume.id)}
                    >
                      <EditRoundedIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={() => openDeleteVolumeDialog(volume.id)}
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

      <VolumeDialog />

      <DeleteDialog
        open={deleteVolumeDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={() => {
          deleteVolume(selectedItemId);
          closeDeleteDialog();
        }}
        title="Delete volume"
        message="Are you sure you want to delete this volume?"
      />
    </>
  );
}
