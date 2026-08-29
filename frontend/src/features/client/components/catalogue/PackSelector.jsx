import { Box, Stack, Typography } from "@mui/material";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

export default function PackSelector({ packs, selectedPack, onSelect }) {
  if (!packs?.length) {
    return (
      <Typography color="text.secondary">
        Aucun pack disponible pour cet article.
      </Typography>
    );
  }

  const actifs = packs.filter((pack) => pack.status === "ACTIF");

  return (
    <Stack spacing={1.1}>
      {actifs.map((pack) => {
        const selected = selectedPack?.id === pack.id;

        return (
          <Box
            key={pack.id}
            onClick={() => onSelect(pack)}
            sx={{
              cursor: "pointer",
              display: "flex",
              alignItems: "stretch",
              borderRadius: 2.5,
              overflow: "hidden",
              border: "1.5px solid",
              borderColor: selected
                ? "var(--color-second)"
                : "var(--color-line)",
              backgroundColor: selected ? "rgba(191,30,45,.045)" : "#fff",
              transition: "border-color .15s ease, background-color .15s ease",
              "&:hover": { borderColor: "var(--color-second)" },
            }}
          >
            {/* Bloc quantité, façon étiquette de caisse */}
            <Box
              sx={{
                width: 64,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: selected
                  ? "var(--color-third)"
                  : "var(--color-fog)",
                transition: "background-color .15s ease",
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Roboto Mono", monospace',
                  fontWeight: 700,
                  fontSize: 20,
                  lineHeight: 1,
                  color: selected ? "#fff" : "var(--color-third)",
                }}
              >
                ×{pack.quantity}
              </Typography>
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ flex: 1, px: 2, py: 1.4 }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 15.5,
                    color: "var(--color-third)",
                  }}
                >
                  Carton de {pack.quantity}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "var(--color-ink-soft)" }}
                >
                  {(pack.prix / pack.quantity).toFixed(2)} DH / unité
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontFamily: '"Roboto Mono", monospace',
                  fontWeight: 700,
                  fontSize: 16.5,
                  color: "var(--color-second)",
                  whiteSpace: "nowrap",
                }}
              >
                {pack.prix.toFixed(2)} DH
              </Typography>

              <Box
                sx={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1.5px solid",
                  borderColor: selected
                    ? "var(--color-second)"
                    : "var(--color-line)",
                  backgroundColor: selected
                    ? "var(--color-second)"
                    : "transparent",
                  transition: "all .15s ease",
                }}
              >
                {selected && (
                  <CheckRoundedIcon sx={{ fontSize: 15, color: "#fff" }} />
                )}
              </Box>
            </Stack>
          </Box>
        );
      })}
    </Stack>
  );
}
