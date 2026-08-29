import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
//
import { formatDate } from "../../../../lib/date";
export default function CommandeCard({ commande, onDetails }) {
  // Configuration dynamique des couleurs selon le statut
  const getStatusConfig = (status) => {
    switch (status) {
      case "VALIDEE":
        return { bg: "#E8F5E9", color: "#2E7D32", label: "Validée" };
      case "ANNULEE":
        return { bg: "#FFEBEE", color: "#C62828", label: "Annulée" };
      case "EN_ATTENTE":
      default:
        return { bg: "#FFF8E1", color: "#F57F17", label: "En attente" };
    }
  };

  const statusConfig = getStatusConfig(commande.status);

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "var(--color-line, #E2E8F0)",
        borderRadius: 4,
        p: 3,
        transition: "all 0.25s ease-in-out",
        "&:hover": {
          borderColor: "var(--color-second, #3B82F6)",
          boxShadow: "0px 10px 25px -5px rgba(0, 0, 0, 0.05)",
          transform: "translateY(-2px)",
        },
      }}
    >
      {/* Top Header : ID & Statut */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2.5,
              backgroundColor: "rgba(0,0,0,0.03)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-second, #000)",
            }}
          >
            <LocalShippingOutlinedIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" fontSize={12}>
              Commande
            </Typography>
            <Typography
              fontWeight={800}
              color="var(--color-third, #000)"
              lineHeight={1.1}
            >
              #{commande.reference}
            </Typography>
          </Box>
        </Stack>

        <Chip
          label={statusConfig.label}
          size="small"
          sx={{
            fontWeight: 700,
            fontSize: 12,
            backgroundColor: statusConfig.bg,
            color: statusConfig.color,
            borderRadius: 2,
            px: 0.5,
          }}
        />
      </Stack>

      {/* Date */}
      <Stack direction="row" alignItems="center" spacing={0.8} mb={2}>
        <CalendarTodayOutlinedIcon
          sx={{ fontSize: 14, color: "text.secondary" }}
        />
        <Typography variant="caption" color="text.secondary" fontWeight={500}>
          {formatDate(commande.dateCreation)}
        </Typography>
      </Stack>

      {/* Liste des Lignes d'articles */}
      <Stack spacing={1.2} mb={2.5}>
        {commande.lignes?.slice(0, 3).map((ligne) => (
          <Box
            key={ligne.id}
            sx={{
              p: 1.2,
              borderRadius: 2.5,
              backgroundColor: "#F8FAFC",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="body2"
              fontWeight={600}
              noWrap
              sx={{ maxWidth: "70%" }}
            >
              {ligne.article?.libelle}{" "}
              <Typography
                component="span"
                variant="caption"
                color="text.secondary"
              >
                (Pack {ligne.pack?.quantity})
              </Typography>
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography
                variant="caption"
                sx={{
                  px: 1,
                  py: 0.2,
                  borderRadius: 1,
                  backgroundColor: "#E2E8F0",
                  fontWeight: 700,
                }}
              >
                x{ligne.quantite}
              </Typography>
              <Typography variant="body2" fontWeight={700}>
                {ligne.prixTotal?.toFixed(2)} DH
              </Typography>
            </Stack>
          </Box>
        ))}

        {commande.lignes?.length > 3 && (
          <Typography
            variant="caption"
            color="text.secondary"
            textAlign="center"
          >
            +{commande.lignes.length - 3} autre(s) article(s)
          </Typography>
        )}
      </Stack>

      <Divider sx={{ borderStyle: "dashed", mb: 2 }} />

      {/* Footer : Prix Total + Action */}
      <Stack className="flex justify-between items-center" direction="row">
        <Box>
          <Typography variant="caption" color="text.secondary" display="block">
            Montant total
          </Typography>
          <Typography
            variant="h6"
            fontWeight={900}
            sx={{ color: "var(--color-second, #000)", lineHeight: 1 }}
          >
            {commande.total?.toFixed(2)}{" "}
            <Typography component="span" variant="caption" fontWeight={800}>
              DH
            </Typography>
          </Typography>
        </Box>

        <Button
          variant="contained"
          disableElevation
          endIcon={<ArrowForwardRoundedIcon />}
          onClick={() => onDetails(commande)}
          sx={{
            borderRadius: 2.5,
            textTransform: "none",
            fontWeight: 700,
            px: 2,
            backgroundColor: "var(--color-third, #1E293B)",
            "&:hover": {
              backgroundColor: "var(--color-second, #0F172A)",
            },
          }}
        >
          Détails
        </Button>
      </Stack>
    </Card>
  );
}
