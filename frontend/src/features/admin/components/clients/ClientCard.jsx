import { Card, Box, Typography, Button, Chip, Avatar } from "@mui/material";
import { MapPin, Phone } from "lucide-react";
import { useDialogStore } from "../../store/dialogueStore";
import {
  useActivateClient,
  useDeactivateClient,
} from "../../hooks/useCrudClient";

export default function ClientCard({ client }) {
  const { mutate: deactivateClient } = useDeactivateClient();
  const { mutate: activateClient } = useActivateClient();

  const initials =
    `${client.nom?.charAt(0) ?? ""}${client.prenom?.charAt(0) ?? ""}`.toUpperCase();

  const openUpdate = useDialogStore((s) => s.openUpdate);

  const isActif = client.status === "ACTIF";

  return (
    <Card
      elevation={0}
      sx={{
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 2,
        borderRadius: "0.75rem", // rounded-xl
        border: "1px solid #e2e8f0", // border-slate-200
        bgcolor: "#ffffff",
        boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Header : Entreprise, Nom & Status */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar
            sx={{
              width: 44,
              height: 44,
              bgcolor: "#f1f5f9", // slate-100
              color: "#334155", // slate-700
              fontWeight: 700,
              fontSize: "0.875rem",
              border: "1px solid #e2e8f0",
            }}
          >
            {initials}
          </Avatar>
          <Box>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "1rem",
                lineHeight: 1.25,
                color: "#1e293b", // slate-800
              }}
            >
              {client.entreprise}
            </Typography>
            <Typography
              sx={{ fontSize: "0.875rem", color: "#64748b", mt: 0.25 }}
            >
              {client.prenom} {client.nom}
            </Typography>
          </Box>
        </Box>

        {/* Badge de statut identique aux articles */}
        <Chip
          label={isActif ? "Actif" : "Inactif"}
          size="small"
          sx={{
            borderRadius: "0.375rem",
            fontSize: "0.75rem",
            fontWeight: 600,
            height: "24px",
            bgcolor: isActif ? "#dcfce7" : "#fee2e2", // green-100 / red-100
            color: isActif ? "#15803d" : "#b91c1c", // green-700 / red-700
            px: 0.5,
          }}
        />
      </Box>

      {/* Informations de contact avec séparation visuelle */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          py: 1.5,
          borderTop: "1px solid #f1f5f9", // slate-100
          borderBottom: "1px solid #f1f5f9",
          fontSize: "0.875rem",
          color: "#475569", // slate-600
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <MapPin size={16} className="text-slate-400 shrink-0" />
          <span className="truncate">{client.adress}</span>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Phone size={16} className="text-slate-400 shrink-0" />
          <span>{client.telephone}</span>
        </Box>
      </Box>

      {/* Boutons d'action */}
      <Box sx={{ display: "flex", gap: 1.5 }}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => openUpdate(client?.id)}
          sx={{
            borderRadius: "0.5rem",
            borderColor: "#cbd5e1", // slate-300
            bgcolor: "#ffffff",
            color: "#334155", // slate-700
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.875rem",
            py: 0.75,
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#f8fafc", // slate-50
              borderColor: "#94a3b8",
            },
          }}
        >
          Voir la fiche
        </Button>

        {!isActif ? (
          <Button
            onClick={() => activateClient(client?.id)}
            variant="contained"
            fullWidth
            bgcolor="primary"
          >
            Activer
          </Button>
        ) : (
          <Button
            onClick={() => deactivateClient(client?.id)}
            variant="outlined"
            fullWidth
            sx={{
              borderRadius: "0.5rem",
              borderColor: "#fca5a5", // red-300
              bgcolor: "#fef2f2", // red-50
              color: "#dc2626", // red-600
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.875rem",
              py: 0.75,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#fee2e2", // red-100
                borderColor: "#f87171",
                color: "#b91c1c",
              },
            }}
          >
            Désactiver
          </Button>
        )}
      </Box>
    </Card>
  );
}
