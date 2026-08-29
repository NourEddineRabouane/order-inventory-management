import { Box, Typography } from "@mui/material";

export default function CatalogueHeader({ count }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 900,
          letterSpacing: "-0.04em",
          color: "var(--color-third)",
        }}
      >
        Catalogue
      </Typography>

      <Typography
        sx={{
          mt: 1,
          color: "var(--color-ink-soft)",
        }}
      >
        Découvrez nos produits et choisissez le conditionnement adapté à vos
        besoins.
      </Typography>

      {typeof count === "number" && (
        <Typography
          variant="body2"
          sx={{
            mt: 2,
            fontWeight: 600,
            color: "var(--color-ink-soft)",
          }}
        >
          {count} produit
          {count > 1 ? "s" : ""}
        </Typography>
      )}
    </Box>
  );
}
