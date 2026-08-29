import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import { useToolsDialogStore } from "../store/toolsDialogStore";
import { packagingSchema } from "../schema/packaging.schema";
import {
  useCreatePackaging,
  usePackaging,
  useUpdatePackaging,
} from "../hooks/useCrudPackaging";

const EMPTY_FORM = {
  libelle: "",
};

export default function PackagingDialog() {
  const open = useToolsDialogStore((state) => state.packagingDialogOpen);

  const selectedPackagingId = useToolsDialogStore(
    (state) => state.selectedPackagingId,
  );

  const closePackaging = useToolsDialogStore((state) => state.closePackaging);

  // Mode Creation ou Edition

  const isEdit = Boolean(selectedPackagingId);

  // Get Packaging
  const { data: packaging, isLoading: isLoadingPackaging } = usePackaging({
    id: selectedPackagingId,
  });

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

    if (packaging) {
      setForm({
        libelle: packaging.libelle ?? "",
      });

      setErrors({});
    }
  }, [isEdit, packaging]);

  // Create

  const createMutation = useCreatePackaging({
    onSuccess: () => {
      setForm(EMPTY_FORM);
      setErrors({});
      closePackaging();
    },
  });

  // Update

  const updateMutation = useUpdatePackaging({
    onSuccess: () => {
      setForm(EMPTY_FORM);
      setErrors({});
      closePackaging();
    },
  });

  // Change Input

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Field Errors
    setErrors((previous) => {
      if (!previous[name]) {
        return previous;
      }

      const next = { ...previous };
      delete next[name];

      return next;
    });
  };

  // Validations

  const validate = () => {
    const result = packagingSchema.safeParse({
      libelle: form.libelle,
    });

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

    setErrors({});

    return result.data;
  };

  // Submit

  const handleSubmit = () => {
    const data = validate();

    if (!data) {
      return;
    }

    // Create

    if (!isEdit) {
      createMutation.mutate(data);
      handleClose();
      return;
    }

    // Update

    updateMutation.mutate({
      id: selectedPackagingId,
      data,
    });

    handleClose();
  };

  // Close

  const handleClose = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    closePackaging();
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
      PaperProps={{
        sx: {
          borderRadius: "16px",
          overflow: "hidden",
        },
      }}
    >
      {/* HEADER */}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2.5,
          backgroundColor: "#f3f4f6",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#111827",
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            {isEdit ? "Modifier le packaging" : "Nouveau packaging"}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#6b7280",
              mt: 0.5,
            }}
          >
            {isEdit
              ? "Modifier le libellé du packaging"
              : "Ajouter un nouveau packaging   "}
          </Typography>
        </Box>

        <IconButton
          onClick={handleClose}
          size="small"
          sx={{
            color: "#111827",
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* CONTENT */}

      <DialogContent
        sx={{
          px: 3,
          pt: 3,
          pb: 2,
          backgroundColor: "white",
        }}
      >
        {isEdit && isLoadingPackaging ? (
          <Typography
            sx={{
              color: "#6b7280",
              py: 2,
            }}
          >
            Chargement du packaging...
          </Typography>
        ) : (
          <TextField
            label="Libellé"
            name="libelle"
            fullWidth
            required
            autoFocus
            value={form.libelle}
            onChange={handleChange}
            error={Boolean(errors.libelle)}
            helperText={errors.libelle}
            placeholder="Ex: Eau, Gazeuses..."
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
              },
            }}
          />
        )}
      </DialogContent>

      {/* ACTIONS */}

      <DialogActions
        sx={{
          px: 3,
          py: 2.5,
          gap: 1,
          backgroundColor: "white",
        }}
      >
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
          disabled={isPending || (isEdit && isLoadingPackaging)}
          variant="contained"
          startIcon={isEdit ? <SaveRoundedIcon /> : <AddRoundedIcon />}
          sx={{
            backgroundColor: "#ef4444",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 2.5,
            boxShadow: "none",

            "&:hover": {
              backgroundColor: "#dc2626",
              boxShadow: "none",
            },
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
