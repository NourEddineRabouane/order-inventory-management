import {
  Box,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { Search, X } from "lucide-react";

const SEARCH_DEBOUNCE_MS = 500;

export default function CommandeFilters({ filters, onChange }) {
  const [localSearch, setLocalSearch] = useState(filters.search ?? "");
  const lastEmitted = useRef(filters.search ?? "");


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

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200">
      {/* Barre de recherche */}
      <Box
        sx={{
          position: "relative",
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

      {/* Filtres par statut (MUI ToggleButtonGroup) */}
      <ToggleButtonGroup
        color="primary"
        value={filters.statut}
        exclusive
        onChange={(e, newStatus) => {
          if (newStatus !== null) onChange({ ...filters, statut: newStatus });
        }}
        size="small"
        sx={{
          width: { xs: "100%", md: "auto" },
          "& .MuiToggleButton-root": {
            textTransform: "none",
            fontWeight: 600,
            flex: { xs: 1, md: "none" },
          },
        }}
      >
        <ToggleButton value="TOUTES">Toutes</ToggleButton>
        <ToggleButton value="VALIDEE">Validées</ToggleButton>
        <ToggleButton value="EN_ATTENTE">En attente</ToggleButton>
        <ToggleButton value="ANNULEE">Annulées</ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
}
