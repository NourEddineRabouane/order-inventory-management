import { Box, Button, Stack, Typography } from "@mui/material";

import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";

export default function EmptyCatalogue({ onReset }) {
  return (
    <Box
      sx={{
        py: 10,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Stack alignItems="center" textAlign="center" spacing={1}>
        <SearchOffRoundedIcon
          sx={{
            fontSize: 58,
            color: "var(--color-ink-soft)",
          }}
        />

        <Typography variant="h6" fontWeight={800}>
          Aucun produit trouvé
        </Typography>

        <Typography color="text.secondary">
          Essayez de modifier vos filtres ou votre recherche.
        </Typography>

        <Button
          onClick={onReset}
          sx={{
            mt: 1,
            color: "var(--color-second)",
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          Réinitialiser les filtres
        </Button>
      </Stack>
    </Box>
  );
}
