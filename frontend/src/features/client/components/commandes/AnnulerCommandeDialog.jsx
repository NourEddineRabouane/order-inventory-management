import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

export default function AnnulerCommandeDialog({
  open,
  onClose,
  onConfirm,
  isLoading,
}) {
  const [motif, setMotif] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = () => {
    if (!motif.trim()) {
      setError(true);
      return;
    }
    onConfirm(motif);
    setMotif("");
    setError(false);
  };

  const handleClose = () => {
    setMotif("");
    setError(false);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
    >
      <DialogTitle className="flex items-center gap-2 text-red-600 font-bold">
        <WarningAmberRoundedIcon /> Annuler la commande
      </DialogTitle>
      <DialogContent>
        <DialogContentText className="mb-4 text-sm text-gray-600">
          Veuillez indiquer la raison pour laquelle vous souhaitez annuler cette
          commande.
        </DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          label="Motif d'annulation"
          type="text"
          fullWidth
          multiline
          rows={3}
          variant="outlined"
          value={motif}
          onChange={(e) => {
            setMotif(e.target.value);
            if (e.target.value.trim()) setError(false);
          }}
          error={error}
          helperText={error ? "Le motif est obligatoire pour annuler." : ""}
        />
      </DialogContent>
      <DialogActions className="px-6 pb-4">
        <Button onClick={handleClose} color="inherit" disabled={isLoading}>
          Retour
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="error"
          disabled={isLoading}
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
        >
          {isLoading ? "Annulation..." : "Confirmer l'annulation"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
