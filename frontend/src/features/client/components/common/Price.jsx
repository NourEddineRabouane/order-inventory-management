import { Stack, Typography } from "@mui/material";

export default function Price({
  value,
  size = "body1",
  color = "var(--color-second)",
  suffix = "DH",
}) {
  return (
    <Stack direction="row" spacing={0.5} alignItems="baseline">
      <Typography
        variant={size}
        sx={{
          fontWeight: 800,
          color,
        }}
      >
        {Number(value ?? 0).toFixed(2)}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color,
          fontWeight: 700,
        }}
      >
        {suffix}
      </Typography>
    </Stack>
  );
}
