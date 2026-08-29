import {
  Box,
  Card,
  CardContent,
  Stack,
  Typography,
  Button,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import PriceCap from "./PriceCap";
import StockStatus from "./StockStatus";

export default function ArticleCard({ article, onSelect }) {
  const image = article.images?.[0]?.secureUrl || "/placeholder-product.png";

  const minPackPrice =
    article.packs?.length > 0
      ? Math.min(...article.packs.map((pack) => pack.prix))
      : article.prix;

  return (
    <Card
      elevation={0}
      onClick={() => onSelect(article)}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        border: "1px solid",
        borderColor: "var(--color-line)",
        borderRadius: 4,
        backgroundColor: "#fff",
        transition:
          "border-color .2s ease, box-shadow .2s ease, transform .2s ease",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 20px 40px rgba(35,31,32,.10)",
          borderColor: "rgba(191,30,45,.3)",
        },
        "&:hover .cap-anchor": { transform: "scale(1.06)" },
      }}
    >
      {/* IMAGE */}
      <Box
        className="rounded-lg"
        sx={{
          position: "relative",
          height: 210,
          backgroundColor: "#fff",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
        }}
      >
        {/* <Box
          component="img"
          src={image}
          alt={article.libelle}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            p: 1.5,
            borderRadius: "8px",
          }}
        />*/}
        <div className="rounded-lg m-4 overflow-hidden max-h-50">
          <img
            src={image}
            alt={article.libelle}
            className="w-full h-full object-contain"
          />
        </div>
      </Box>

      {/* CONTENT */}
      <CardContent
        sx={{
          p: 2.5,
          pb: "20px !important",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box>
          {article.categorie?.libelle && (
            <Box
              sx={{
                color: "rgba(35,31,32,.85)",
              }}
            >
              <Typography
                sx={{
                  color: "rgba(35,31,32,.85)",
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
        </Box>
        <div className="flex w-full justify-between">
          <Box>
            <Typography
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontSize: 23,
                fontWeight: 700,
                color: "var(--color-third)",
                lineHeight: 1.15,
              }}
            >
              {article.libelle}
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.8}
              sx={{ mt: 0.6 }}
            >
              {article.volume && (
                <Typography
                  variant="body2"
                  sx={{ color: "var(--color-ink-soft)" }}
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
                    variant="body2"
                    sx={{ color: "var(--color-ink-soft)" }}
                  >
                    {article.packaging.libelle}
                  </Typography>
                </>
              )}
            </Stack>

            <Box sx={{ mt: 1 }}>
              <StockStatus status={article.status} />
            </Box>
          </Box>

          <Box
            className="cap-anchor"
            sx={{
              // position: "relative",
              // top: 14,
              // right: 14,
              transition: "transform .2s ease",
            }}
          >
            <PriceCap price={minPackPrice} size={76} />
          </Box>
        </div>
        <Box flex={1} />

        <Button
          fullWidth
          disableElevation
          endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(article);
          }}
          sx={{
            mt: 2.5,
            py: 1.15,
            borderRadius: 2.5,
            backgroundColor: "var(--color-third)",
            color: "#fff",
            textTransform: "none",
            fontWeight: 700,
            fontSize: 14.5,
            justifyContent: "space-between",
            px: 2,

            "&:hover": { backgroundColor: "var(--color-second)" },
          }}
        >
          Choisir un pack
        </Button>
      </CardContent>
    </Card>
  );
}
