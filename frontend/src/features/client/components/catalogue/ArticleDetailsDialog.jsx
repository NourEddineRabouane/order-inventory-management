import { useEffect, useMemo, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import PackSelector from "./PackSelector";
import PriceCap from "./PriceCap";
import StockStatus from "./StockStatus";

import { useCartStore } from "../../store/cart.store";
import ImageCarousel from "../common/ImageCarousel";

export default function ArticleDetailsDialog({ article, open, onClose }) {
  const addItem = useCartStore((state) => state.addItem);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [selectedPack, setSelectedPack] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (article?.packs?.length) {
      const firstActivePack = article.packs.find(
        (pack) => pack.status === "ACTIF",
      );
      setSelectedPack(firstActivePack ?? null);
      setQuantity(1);
    }
  }, [article]);

  const carouselImages = useMemo(
    () =>
      (article?.images || []).map((img) => ({
        src: img.secureUrl,
        alt: article?.libelle,
      })),
    [article],
  );

  console.log(carouselImages);

  if (!article) return null;

  const displayedPrice = selectedPack ? selectedPack.prix : article.prix;
  const total = selectedPack ? selectedPack.prix * quantity : 0;

  const handleAddToCart = () => {
    if (!selectedPack) return;
    addItem({ article, pack: selectedPack, quantity });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          borderRadius: { xs: 0, md: 4 },
          overflow: "hidden",
        },
      }}
    >
      <DialogContent
        sx={{
          p: 0,
          display: "flex",
          flexDirection: "column",
          height: { xs: "100dvh", md: "min(85vh, 640px)" },
          position: "relative",
        }}
      >
        {/* Bouton fermer — toujours au-dessus, même position sur mobile/desktop */}
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 12,
            top: 12,
            zIndex: 20,
            backgroundColor: "#fff",
            boxShadow: "0 4px 15px rgba(0,0,0,.15)",
            "&:hover": { backgroundColor: "var(--color-fog)" },
          }}
        >
          <CloseRoundedIcon />
        </IconButton>

        {/* Zone image + infos (colonne qui scrolle sur mobile comme sur desktop) */}
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            overflow: "hidden",
          }}
        >
          {/* IMAGE */}
          <Box
            sx={{
              position: "relative",
              flexShrink: 0,
              width: { xs: "100%", md: "44%" },
              backgroundColor: "var(--color-fog)",
              p: { xs: 2, md: 3 },
              display: "flex",
              alignItems: "center",
            }}
          >
            {article.categorie?.libelle && (
              <Box
                sx={{
                  position: "absolute",
                  top: { xs: 26, md: 26 },
                  left: 26,
                  zIndex: 5,
                  px: 1.4,
                  py: 0.45,
                  borderRadius: 999,
                  backgroundColor: "rgba(35,31,32,.85)",
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: 0.4,
                    textTransform: "uppercase",
                  }}
                >
                  {article.categorie.libelle}
                </Typography>
              </Box>
            )}

            <Box sx={{ width: "100%" }}>
              <ImageCarousel images={carouselImages} />
            </Box>
          </Box>

          {/* CONTENU — seule zone qui défile */}
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              p: { xs: 3, md: 4 },
            }}
          >
            <Typography
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: { xs: 24, md: 32 },
                lineHeight: 1.08,
                color: "var(--color-third)",
              }}
            >
              {article.libelle}
            </Typography>

            <Stack
              direction="row"
              flexWrap="wrap"
              alignItems="center"
              spacing={1}
              sx={{ mt: 1 }}
            >
              {article.volume && (
                <Typography
                  sx={{ color: "var(--color-ink-soft)", fontSize: 14.5 }}
                >
                  {article.volume.value} {article.volume.unitee}
                </Typography>
              )}
              {article.packaging && (
                <>
                  <Box
                    sx={{
                      width: 3,
                      height: 3,
                      borderRadius: "50%",
                      backgroundColor: "var(--color-line)",
                    }}
                  />
                  <Typography
                    sx={{ color: "var(--color-ink-soft)", fontSize: 14.5 }}
                  >
                    {article.packaging.libelle}
                  </Typography>
                </>
              )}
              <Box
                sx={{
                  width: 3,
                  height: 3,
                  borderRadius: "50%",
                  backgroundColor: "var(--color-line)",
                }}
              />
              <StockStatus status={article.status} />
            </Stack>

            <Divider sx={{ my: 2.5, borderColor: "var(--color-line)" }} />

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: 0.4,
                textTransform: "uppercase",
                color: "var(--color-ink-soft)",
                mb: 1.5,
              }}
            >
              Choisissez votre pack
            </Typography>

            <PackSelector
              packs={article.packs}
              selectedPack={selectedPack}
              onSelect={setSelectedPack}
            />
          </Box>
        </Box>

        {/* BARRE D'ACTION — toujours visible, ne défile jamais */}
        <Box
          className="flex justify-between items-center max-sm:flex-col max-sm:w-full"
          sx={{
            flexShrink: 0,
            borderTop: "1px solid",
            borderColor: "var(--color-line)",
            backgroundColor: "#fff",
            p: { xs: 2.25, md: 3 },
            width: { sm: "100%" },
          }}
        >
          <Stack
            className="flex justify-between items-center gap-3 max-sm:w-full"
            direction="row"
            justifyContent="space-between"
            alignItems="center"

            sx={{ mb: 2 }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                color: "var(--color-third)",
                fontSize: 14.5,
              }}
            >
              Quantité
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              sx={{
                border: "1.5px solid",
                borderColor: "var(--color-line)",
                borderRadius: 999,
                px: 0.5,
              }}
            >
              <IconButton
                size="small"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                sx={{ color: "var(--color-third)" }}
              >
                <RemoveRoundedIcon fontSize="small" />
              </IconButton>

              <Typography
                sx={{
                  minWidth: 32,
                  textAlign: "center",
                  fontFamily: '"Roboto Mono", monospace',
                  fontWeight: 700,
                }}
              >
                {quantity}
              </Typography>

              <IconButton
                size="small"
                onClick={() => setQuantity((q) => q + 1)}
                sx={{ color: "var(--color-third)" }}
              >
                <AddRoundedIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>

          <Stack
            className="max-sm:w-full"
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "var(--color-ink-soft)", fontWeight: 600 }}
              >
                Total
              </Typography>
              <Typography
                sx={{
                  fontFamily: '"Roboto Mono", monospace',
                  fontWeight: 700,
                  fontSize: 24,
                  color: "var(--color-second)",
                  lineHeight: 1.1,
                }}
              >
                {total.toFixed(2)} DH
              </Typography>
            </Box>

            <Button
              variant="contained"
              disableElevation
              fullWidth={isMobile}
              startIcon={<ShoppingCartOutlinedIcon />}
              onClick={handleAddToCart}
              disabled={!selectedPack}
              sx={{
                py: 1.4,
                px: 3,
                borderRadius: 2.5,
                backgroundColor: "var(--color-second)",
                textTransform: "none",
                fontWeight: 700,
                fontSize: 15,

                "&:hover": { backgroundColor: "var(--color-second-dark)" },
                "&.Mui-disabled": {
                  backgroundColor: "var(--color-fog)",
                  color: "var(--color-ink-soft)",
                },
              }}
            >
              Ajouter au panier
            </Button>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
