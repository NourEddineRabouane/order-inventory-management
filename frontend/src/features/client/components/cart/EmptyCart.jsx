import { Box, Button, Stack, Typography } from "@mui/material";

import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

export default function EmptyCart({ onContinueShopping }) {
  return (
    <Stack
      className="justify-center items-center gap-2"
      spacing={1}
      sx={{
        minHeight: 400,
        px: 3,
      }}
    >
      <Box
        className="w-full flex justify-center items-center"
        sx={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--color-fog)",
        }}
      >
        <ShoppingBagOutlinedIcon
          sx={{
            fontSize: 38,
            color: "var(--color-ink-soft)",
          }}
        />
      </Box>

      <Typography variant="h6" fontWeight={800} sx={{ mt: 1 }}>
        Votre panier est vide
      </Typography>

      <Typography color="text.secondary" className="max-w-[80%] text-center">
        Ajoutez des produits pour commencer votre commande
      </Typography>

      <Button
        variant="contained"
        onClick={onContinueShopping}
        sx={{
          mt: 2,
          borderRadius: 2.5,
          backgroundColor: "var(--color-second)",
          textTransform: "none",
          fontWeight: 700,
        }}
      >
        Voir le catalogue
      </Button>
    </Stack>
  );
}
