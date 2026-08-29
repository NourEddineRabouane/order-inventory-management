import { Chip } from "@mui/material";

const STATUS_CONFIG = {
  EN_ATTENTE: {
    label: "En attente",
    background: "rgba(245,158,11,.12)",
    color: "#b45309",
  },

  CONFIRMEE: {
    label: "Confirmée",
    background: "rgba(59,130,246,.12)",
    color: "#2563eb",
  },

  EN_PREPARATION: {
    label: "En préparation",
    background: "rgba(139,92,246,.12)",
    color: "#7c3aed",
  },

  EN_LIVRAISON: {
    label: "En livraison",
    background: "rgba(14,165,233,.12)",
    color: "#0284c7",
  },

  LIVREE: {
    label: "Livrée",
    background: "rgba(34,197,94,.12)",
    color: "#16a34a",
  },

  ANNULEE: {
    label: "Annulée",
    background: "rgba(191,30,45,.10)",
    color: "var(--color-second)",
  },
};

export default function CommandeStatusChip({ status, className }) {
  const config = STATUS_CONFIG[status] ?? {
    label: status ?? "Inconnu",
    background: "var(--color-fog)",
    color: "var(--color-third)",
  };

  return (
    <Chip
      className={className}
      label={config.label}
      size="small"
      sx={{
        fontWeight: 700,
        backgroundColor: config.background,
        color: config.color,
      }}
    />
  );
}
