import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  TextField,
  InputAdornment,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import useCreateClientForm from "../../hooks/useCreateClientForm";
import { useCreateClient } from "../../hooks/useCrudClient";
import { useDialogStore } from "../../store/dialogueStore";
import { fieldSx } from "../../api/materialui.utils";
import { clientSchema } from "../../schema/client.schema";

import toast from "react-hot-toast";

export default function CreateClientDialog() {
  const [open, closeCreate] = [
    useDialogStore((s) => s.createOpen),
    useDialogStore((s) => s.closeCreate),
  ];
  const { form, errors, handleChange, resetForm, validate } =
    useCreateClientForm();
  const { mutate, isPending } = useCreateClient({
    onSuccess: () => {
      toast.success("Client créé avec succès");
      resetForm();
      closeCreate();
    },
  });

  const handleSubmit = () => {
    const data = validate(clientSchema);
    if (data) mutate(data);
  };

  const handleClose = () => {
    resetForm();
    closeCreate();
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          overflow: "hidden",
          backgroundColor: "#ffffff",
        },
      }}
      fullScreen={isMobile}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2,
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "#ffffff",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{ color: "#111827", fontWeight: 700, fontSize: "1.125rem" }}
          >
            Créer un client
          </Typography>
          <Typography variant="body2" sx={{ color: "#6b7280", mt: 0.25 }}>
            Le compte sera créé et géré par l'administrateur
          </Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          size="small"
          sx={{ color: "#6b7280", "&:hover": { color: "#111827" } }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ backgroundColor: "#ffffff", px: 3, pt: 2.5, pb: 1 }}>
        {/* --- Informations utilisateur --- */}
        <Typography
          variant="overline"
          sx={{
            color: "#374151",
            fontWeight: 700,
            letterSpacing: 0.5,
            fontSize: "0.75rem",
          }}
        >
          Informations utilisateur
        </Typography>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1 mb-3">
          <div>
            <TextField
              label="Nom"
              fullWidth
              required
              value={form.nom}
              onChange={handleChange("nom")}
              error={!!errors.nom}
              helperText={errors.nom}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineRoundedIcon
                      sx={{ color: "#9ca3af", fontSize: 20 }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          <div>
            <TextField
              label="Prénom"
              fullWidth
              required
              value={form.prenom}
              onChange={handleChange("prenom")}
              error={!!errors.prenom}
              helperText={errors.prenom}
              sx={fieldSx}
            />
          </div>
          <div className="sm:col-span-2">
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              value={form.email}
              onChange={handleChange("email")}
              error={!!errors.email}
              helperText={errors.email}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon
                      sx={{ color: "#9ca3af", fontSize: 20 }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          <div className="sm:col-span-2">
            <TextField
              label="Mot de passe"
              type="password"
              fullWidth
              required
              value={form.password}
              onChange={handleChange("password")}
              error={!!errors.password}
              helperText={errors.password}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ color: "#9ca3af", fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />
          </div>
        </div>

        <Divider sx={{ borderColor: "#e5e7eb", my: 2 }} />

        {/* --- Informations client (optionnel) --- */}
        <Typography
          variant="overline"
          sx={{
            color: "#374151",
            fontWeight: 700,
            letterSpacing: 0.5,
            fontSize: "0.75rem",
          }}
        >
          Informations client (optionnel)
        </Typography>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1 mb-2">
          <div className="sm:col-span-2">
            <TextField
              label="Nom de la société"
              fullWidth
              value={form.nomSociete}
              onChange={handleChange("nomSociete")}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BusinessOutlinedIcon
                      sx={{ color: "#9ca3af", fontSize: 20 }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          <div>
            <TextField
              label="Téléphone"
              fullWidth
              value={form.telephone}
              onChange={handleChange("telephone")}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneOutlinedIcon
                      sx={{ color: "#9ca3af", fontSize: 20 }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          <div>
            <TextField
              label="Ville"
              fullWidth
              value={form.ville}
              onChange={handleChange("ville")}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PlaceOutlinedIcon
                      sx={{ color: "#9ca3af", fontSize: 20 }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          <div className="sm:col-span-2">
            <TextField
              label="Adresse"
              fullWidth
              multiline
              minRows={2}
              value={form.adresse}
              onChange={handleChange("adresse")}
              sx={fieldSx}
            />
          </div>
        </div>
      </DialogContent>

      <DialogActions
        sx={{
          backgroundColor: "#ffffff",
          px: 3,
          py: 2,
          borderTop: "1px solid #e5e7eb",
          gap: 1,
        }}
      >
        <Button
          onClick={handleClose}
          sx={{
            color: "#4b5563",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
            px: 2.5,
            "&:hover": { backgroundColor: "#f3f4f6" },
          }}
        >
          Annuler
        </Button>
        <Button
          onClick={() => handleSubmit()}
          disabled={isPending}
          variant="contained"
          startIcon={<AddRoundedIcon />}
          sx={{
            backgroundColor: "#bf1e2d",
            color: "#ffffff",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
            px: 2.5,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#991b1b",
              boxShadow: "none",
            },
          }}
        >
          {isPending ? "Création..." : "Créer un client"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
