import { useState } from "react";
import {
  useCreateVolume,
  useUpdateVolume,
  useVolume,
} from "../hooks/useCrudVolumes";
import { useToolsDialogStore } from "../store/toolsDialogStore";
import { useEffect } from "react";
import { volumeSchema } from "../schema/volume.schema";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

const EMPTY_FORM = { value: 0, unitee: "" };

export default function VolumeDialog() {
  const open = useToolsDialogStore((state) => state.volumeDialogOpen);

  const selectedVolumeId = useToolsDialogStore(
    (state) => state.selectedVolumeId,
  );
  const closeVolume = useToolsDialogStore((state) => state.closeVolume);

  const isEdit = Boolean(selectedVolumeId);

  const { data: volume, isLoading } = useVolume({ id: selectedVolumeId });
  console.log(volume);
  // Form
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Synchronize form
  useEffect(() => {
    if (!isEdit) {
      setForm(EMPTY_FORM);
      setErrors({});
      return;
    }

    if (volume) {
      setForm({
        value: volume?.value ?? 0,
        unitee: volume?.unitee ?? "",
      });

      setErrors({});
    }
  }, [volume, isEdit]);

  // Create
  const createMutation = useCreateVolume({
    onSuccess: () => {
      setForm(EMPTY_FORM);
      setErrors({});
      closeVolume();
    },
  });

  // Update
  const updateMutation = useUpdateVolume({
    onSuccess: () => {
      setForm(EMPTY_FORM);
      setErrors({});
      closeVolume();
    },
  });

  // Change Inputs
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Field Errors
    setErrors((prev) => {
      if (!prev[name]) {
        return prev;
      }

      const next = { ...prev };
      delete next[name];

      return next;
    });
  };

  // Validation
  const validate = () => {
    const result = volumeSchema.safeParse({
      value: parseFloat(form.value),
      unitee: form.unitee,
    });

    console.log(result);
    if (!result.success) {
      const fieldErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);

      return null;
    }

    return result.data;
  };

  // Submit
  const handleSubmit = () => {
    const data = validate();
    if (!data) {
      return;
    }

    if (!isEdit) {
      createMutation.mutate(data);
      handleClose();
      return;
    }

    updateMutation.mutate({
      id: selectedVolumeId,
      data,
    });

    handleClose();

  };

  // Close
  const handleClose = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    closeVolume();
  };

  // Loading
  const isPending = createMutation.isPending || updateMutation.isPending;

  // Render
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: "16px", overflow: "hidden" } }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2.5,
          bgcolor: "#f3f4f6",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ color: "#111827", fontWeight: 700 }}>
            {isEdit ? "Modifier le volume" : "Nouveau volume"}
          </Typography>
          <Typography variant="body2" sx={{ color: "#6b7280", mt: 0.5 }}>
            {isEdit ? "Modifier le volume" : "Ajouter un nouveau volume"}
          </Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          size="small"
          sx={{ color: "#111827" }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ px: 3, pt: 3, pb: 2, bgcolor: "#fff" }}>
        {isEdit && isLoading ? (
          <Typography
            sx={{
              color: "#6b7280",
              py: 2,
            }}
          >
            Chargement du volume en cours...
          </Typography>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="valeur"
              name="value"
              fullWidth
              required
              autoFocus
              value={parseFloat(form.value)}
              onChange={handleChange}
              error={Boolean(errors.value)}
              helperText={errors.value}
              type="number"
              placeholder="1,2,3..."
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <InputLabel htmlFor="unitee">Unité</InputLabel>
            <Select
              label="Unité"
              name="unitee"
              value={form.unitee}
              onChange={handleChange}
              error={Boolean(errors.unitee)}
              helperText={errors.unitee}
              inputProps={{ id: "unitee" }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            >
              <MenuItem value="l">l</MenuItem>
              <MenuItem value="cl">cl</MenuItem>
              <MenuItem value="ml">ml</MenuItem>
            </Select>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2.5, gap: 1, bgcolor: "#fff" }}>
        <Button
          onClick={handleClose}
          disabled={isPending}
          sx={{
            color: "#6b7280",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 2.5,
          }}
        >
          Annuler
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isPending}
          variant="contained"
          startIcon={isEdit ? <SaveRoundedIcon /> : <AddRoundedIcon />}
          sx={{
            bgcolor: "#ef4444",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 2.5,
            boxShadow: "none",
            "&:hover": { bgcolor: "#dc2626", boxShadow: "none" },
          }}
        >
          {isPending
            ? isEdit
              ? "Enregistrement..."
              : "Création..."
            : isEdit
              ? "Enregistrer"
              : "Ajouter"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
