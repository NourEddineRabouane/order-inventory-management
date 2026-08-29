import { Box, Typography } from "@mui/material";

/**
 * Le badge "capsule" : la seule fantaisie visuelle du catalogue.
 * Un anneau dentelé (comme le sertissage d'une capsule de bouteille)
 * autour d'un disque plein qui affiche le prix.
 */
export default function PriceCap({ price, size = 80, prefix = "dès" }) {
  const ring = Math.round(size * 0.09);
  const gap = Math.round(size * 0.03);

  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        p: `${ring}px`,
        background:
          "repeating-conic-gradient(var(--color-second-dark) 0deg 9deg, var(--color-second) 9deg 18deg)",
        boxShadow: "0 10px 24px rgba(35,31,32,.28)",
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          p: `${gap}px`,
          backgroundColor: "#fff",
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            backgroundColor: "var(--color-second)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: 1,
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,.75)",
              fontFamily: '"Barlow Condensed", sans-serif',
              fontSize: size * 0.135,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 0.6,
              mb: 0.2,
            }}
          >
            {prefix}
          </Typography>
          <Typography
            sx={{
              color: "#fff",
              fontFamily: '"Roboto Mono", monospace',
              fontSize: size * 0.22,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            {Number(price).toFixed(2)}
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,.75)",
              fontFamily: '"Barlow Condensed", sans-serif',
              fontSize: size * 0.12,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            DH
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
