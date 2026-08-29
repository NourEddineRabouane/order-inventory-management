import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

export default function ConfirmCommandeActionDialog({
  open,
  actionType,
  commandeId,
  reference,
  motif,
  onMotifChange,
  onClose,
  onConfirm,
  isLoading,
}) {
  if (!open) return null;

  const isCancel = actionType === "cancel";
  const isValidate = actionType === "validate";
  const isDelete = actionType === "delete";

  const getTitle = () => {
    if (isValidate) return `Valider la commande #${reference}`;
    if (isCancel) return `Annuler la commande #${reference}`;
    if (isDelete) return `Supprimer la commande #${reference}`;
    return "Confirmation";
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3 },
      }}
    >
      <DialogTitle className="font-bold text-slate-800 flex items-center gap-2">
        {(isCancel || isDelete) && (
          <WarningAmberRoundedIcon color="error" fontSize="small" />
        )}
        {getTitle()}
      </DialogTitle>

      <DialogContent className="space-y-4 pt-1">
        <Typography variant="body2" color="text.secondary">
          {isValidate &&
            "Voulez-vous vraiment valider cette commande ? Le stock des articles sera déduit immédiatement."}
          {isCancel &&
            "Veuillez renseigner le motif de l'annulation ci-dessous pour informer le client."}
          {isDelete &&
            "Attention : La suppression de cette commande est irréversible."}
        </Typography>

        {isCancel && (
          <Box className="mt-3">
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Motif d'annulation *"
              placeholder="Ex: Rupture de stock, indisponibilité du fournisseur..."
              value={motif || ""}
              onChange={onMotifChange}
              variant="outlined"
              size="small"
              autoFocus
              error={!motif || motif.trim() === ""}
              helperText={
                !motif || motif.trim() === ""
                  ? "Le motif est requis pour annuler."
                  : ""
              }
            />
          </Box>
        )}
      </DialogContent>

      <DialogActions className="p-4 bg-slate-50 border-t border-slate-100">
        <Button
          onClick={onClose}
          disabled={isLoading}
          sx={{ textTransform: "none", fontWeight: 600 }}
        >
          Annuler
        </Button>

        <Button
          variant="contained"
          color={isCancel || isDelete ? "error" : "primary"}
          onClick={onConfirm}
          disabled={isLoading || (isCancel && !motif?.trim())}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2,
            px: 3,
          }}
        >
          {isLoading ? "Traitement..." : "Confirmer"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
