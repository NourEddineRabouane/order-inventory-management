import { Box, Typography, Button } from "@mui/material";
import { SearchX, Plus } from "lucide-react";

export default function EmptyState({
  title = "Aucun résultat trouvé",
  description = "Il n'y a aucun élément à afficher pour le moment.",
  icon: Icon = SearchX,
  actionLabel,
  onAction,
  showAction = false,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 10,
        px: 4,
        textAlign: "center",
        bgcolor: "white",
        borderRadius: 3,
        border: "1px dashed #e5e7eb",
        minHeight: 320,
      }}
    >
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          bgcolor: "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 3,
        }}
      >
        <Icon size={32} color="#9ca3af" strokeWidth={1.5} />
      </Box>

      <Typography
        sx={{
          fontSize: "1.125rem",
          fontWeight: 600,
          color: "#111827",
          mb: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          fontSize: "0.875rem",
          color: "#6b7280",
          maxWidth: 320,
          mb: showAction ? 3 : 0,
        }}
      >
        {description}
      </Typography>

      {showAction && onAction && (
        <Button
          variant="contained"
          startIcon={<Plus size={18} />}
          onClick={onAction}
          sx={{
            borderRadius: 2,
            bgcolor: "#dc2626",
            color: "white",
            textTransform: "none",
            fontWeight: 500,
            px: 3,
            py: 1,
            "&:hover": { bgcolor: "#b91c1c" },
          }}
        >
          {actionLabel || "Ajouter"}
        </Button>
      )}
    </Box>
  );
}
