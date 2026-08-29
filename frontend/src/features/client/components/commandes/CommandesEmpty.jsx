import { Button, Stack, Typography } from "@mui/material";

import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

export default function CommandesEmpty({ onCatalogue }) {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      spacing={1}
      sx={{
        minHeight: 400,
      }}
    >
      <ReceiptLongOutlinedIcon
        sx={{
          fontSize: 64,
          color: "var(--color-ink-soft)",
        }}
      />

      <Typography variant="h6" fontWeight={800}>
        Aucune commande
      </Typography>

      <Typography color="text.secondary">
        Vous n'avez encore passé aucune commande.
      </Typography>

      <Button
        variant="contained"
        onClick={onCatalogue}
        sx={{
          mt: 2,
          borderRadius: 2.5,
          backgroundColor: "var(--color-second)",
          textTransform: "none",
          fontWeight: 700,
        }}
      >
        Découvrir le catalogue
      </Button>
    </Stack>
  );
}
