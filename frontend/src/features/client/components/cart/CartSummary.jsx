import { Box, Button, Divider, Stack, Typography } from "@mui/material";

import { useCartStore } from "../../store/cart.store";

export default function CartSummary({ onCheckout }) {
  const items = useCartStore((state) => state.items);

  const total = useCartStore((state) => state.getTotal());

  const totalUnits = useCartStore((state) => state.getTotalUnits());

  if (!items.length) {
    return null;
  }

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "var(--color-line)",
        borderRadius: 3,
        p: 3,
        position: "sticky",
        top: 100,
      }}
    >
      <Typography variant="h6" fontWeight={800}>
        Résumé
      </Typography>

      <Stack spacing={1.5} sx={{ mt: 3 }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography color="text.secondary">Packs</Typography>

          <Typography fontWeight={700}>
            {items.reduce((sum, item) => sum + item.quantity, 0)}
          </Typography>
        </Stack>

        <Stack direction="row" justifyContent="space-between">
          <Typography color="text.secondary">Quantité totale</Typography>

          <Typography fontWeight={700}>{totalUnits}</Typography>
        </Stack>
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography fontWeight={700}>Total</Typography>

        <Typography variant="h5" fontWeight={900} color="var(--color-second)">
          {total.toFixed(2)} DH
        </Typography>
      </Stack>

      <Button
        fullWidth
        variant="contained"
        onClick={onCheckout}
        sx={{
          mt: 3,
          py: 1.5,
          borderRadius: 2.5,
          backgroundColor: "var(--color-second)",
          textTransform: "none",
          fontWeight: 800,

          "&:hover": {
            backgroundColor: "var(--color-second-dark)",
          },
        }}
      >
        Passer la commande
      </Button>
    </Box>
  );
}
