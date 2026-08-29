import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Stack,
  IconButton,
  Paper,
  Chip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Search, X, SlidersHorizontal } from "lucide-react";
import {
  CategorieAutoComplete,
  PackagingAutoComplete,
  VolumeAutoComplete,
} from "../../../admin/components/articles/ArticleFilters";

const EMPTY_FILTERS = {
  search: "",
  categorieId: null,
  packagingId: null,
  volumeId: null,
};

const SEARCH_DEBOUNCE_MS = 800;

export default function CatalogueFilters({
  filters,
  onChange,
  categories,
  packagings,
  volumes,
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { categorieId, packagingId, volumeId } = filters;

  // --- Recherche : state 100% local pour un affichage instantané -----
  // On ne remonte la valeur au parent (donc le fetch réseau) qu'après
  // que l'utilisateur ait arrêté de taper pendant SEARCH_DEBOUNCE_MS.
  const [localSearch, setLocalSearch] = useState(filters.search ?? "");
  const lastEmitted = useRef(filters.search ?? "");

  // Si filters.search change depuis l'EXTÉRIEUR (ex: bouton "réinitialiser"
  // du catalogue vide), on resynchronise l'input local.
  useEffect(() => {
    if (filters.search !== lastEmitted.current) {
      setLocalSearch(filters.search ?? "");
      lastEmitted.current = filters.search ?? "";
    }
  }, [filters.search]);

  // Debounce : on n'émet vers le parent qu'après la pause de frappe.
  useEffect(() => {
    if (localSearch === lastEmitted.current) return;
    const timer = setTimeout(() => {
      lastEmitted.current = localSearch;
      onChange({ ...filters, search: localSearch });
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localSearch]);

  const activeCount = useMemo(
    () => [categorieId, packagingId, volumeId].filter((v) => v != null).length,
    [categorieId, packagingId, volumeId],
  );

  const handleReset = () => {
    setLocalSearch("");
    lastEmitted.current = "";
    onChange({ ...EMPTY_FILTERS });
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 1.5, sm: 2 },
        borderRadius: 3,
        borderColor: "divider",
        bgcolor: "#fff",
      }}
    >
      <Stack spacing={2}>
        {/* Barre de recherche — input natif, pas de TextField MUI */}
        <Box
          sx={{
            position: "relative",
            // maxWidth: 448,
            width: "100%",
          }}
        >
          <Search
            size={18}
            color="#8a8886"
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
            }}
          />

          <Box
            component="input"
            // className="w-full"
            type="text"
            placeholder="Rechercher un article..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            sx={{
              width: "100%",
              boxSizing: "border-box",
              fontFamily: "inherit",
              fontSize: 14,
              color: "text.primary",
              bgcolor: "background.default",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2.5,
              py: "10px",
              pl: "42px",
              pr: localSearch ? "38px" : "14px",
              outline: "none",
              transition: "border-color .15s ease",
              "&:focus": { borderColor: "primary.main" },
              "&::placeholder": { color: "#8a8886" },
            }}
          />

          {localSearch && (
            <IconButton
              size="small"
              onClick={() => setLocalSearch("")}
              sx={{
                position: "absolute",
                right: 6,
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              <X size={16} />
            </IconButton>
          )}
        </Box>

        {/* En-tête filtres (mobile) */}
        {isMobile && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            color="text.secondary"
          >
            <SlidersHorizontal size={16} />
            <Typography variant="body2" fontWeight={600}>
              Filtres{activeCount > 0 ? ` (${activeCount})` : ""}
            </Typography>
          </Stack>
        )}

        {/* Sélecteurs */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          alignItems={{ xs: "stretch", sm: "center" }}
          flexWrap="wrap"
          useFlexGap
        >
          <Box sx={{ flex: 1, minWidth: { sm: 180 } }}>
            <CategorieAutoComplete
              categories={categories}
              value={categorieId}
              onChange={(newValue) =>
                onChange({ ...filters, categorieId: newValue })
              }
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: { sm: 180 } }}>
            <PackagingAutoComplete
              packagings={packagings}
              value={packagingId}
              onChange={(newValue) =>
                onChange({ ...filters, packagingId: newValue })
              }
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: { sm: 180 } }}>
            <VolumeAutoComplete
              volumes={volumes}
              value={volumeId}
              onChange={(newValue) =>
                onChange({ ...filters, volumeId: newValue })
              }
            />
          </Box>

          {activeCount > 0 && (
            <Chip
              label="Réinitialiser"
              onClick={handleReset}
              onDelete={handleReset}
              deleteIcon={<X size={14} />}
              variant="outlined"
              sx={{
                alignSelf: { xs: "flex-start", sm: "center" },
                borderColor: "divider",
                color: "text.secondary",
                fontWeight: 600,
                "&:hover": { bgcolor: "background.default" },
              }}
            />
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
