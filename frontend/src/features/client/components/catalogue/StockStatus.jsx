import { Box, Stack, Typography } from "@mui/material";

const STATUS_MAP = {
  EN_STOCK: { label: "En stock", color: "#2f7a4d" },
  STOCK_FAIBLE: { label: "Stock faible", color: "#b8860b" },
  RUPTURE: { label: "Rupture", color: "var(--color-ink-soft)" },
};

export default function StockStatus({ status, size = "sm" }) {
  const info = STATUS_MAP[status] ?? STATUS_MAP.EN_STOCK;
  const fontSize = size === "sm" ? 12.5 : 13.5;

  return (
    <Stack direction="row" alignItems="center" spacing={0.8}>
      <Box
        sx={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          backgroundColor: info.color,
          boxShadow: `0 0 0 3px ${info.color}22`,
        }}
      />
      <Typography sx={{ fontSize, fontWeight: 600, color: info.color }}>
        {info.label}
      </Typography>
    </Stack>
  );
}
