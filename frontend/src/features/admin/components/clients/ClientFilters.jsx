import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import { Search, RotateCcw } from "lucide-react";
import { useDebounce } from "../../hooks/useDebounce";

const STATUS_OPTIONS = [
  { value: "all", label: "Tous les statuts" },
  { value: "ACTIF", label: "Actif" },
  { value: "INACTIF", label: "Inactif" },
];

export default function ClientFilters({ filters, onChange }) {
  const [searchInput, setSearchInput] = useState(filters.search || "");
  const debouncedSearch = useDebounce(searchInput, 500);

  // Met à jour la recherche parente avec le debounce
  useEffect(() => {
    onChange({ search: debouncedSearch.trim() });
  }, [debouncedSearch]);

  const handleReset = () => {
    setSearchInput("");
    onChange({ search: "", status: "all" });
  };

  const hasActiveFilters = Boolean(
    searchInput || (filters.status && filters.status !== "all"),
  );

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 mb-4 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
        {/* Recherche client */}
        <div className="w-full sm:flex-1">
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Recherche
          </label>
          <TextField
            placeholder="Rechercher un client, entreprise..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={16} className="text-slate-400" />
                </InputAdornment>
              ),
            }}
            className="bg-slate-50"
          />
        </div>

        {/* Statut */}
        <div className="w-full sm:w-52">
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Statut
          </label>
          <TextField
            select
            value={filters.status || "all"}
            onChange={(e) => onChange({ status: e.target.value })}
            size="small"
            fullWidth
            className="bg-slate-50"
          >
            {STATUS_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>
        </div>

        {/* Bouton Réinitialiser */}
        <div className="w-full sm:w-auto">
          <Button
            onClick={handleReset}
            disabled={!hasActiveFilters}
            variant="outlined"
            size="small"
            startIcon={<RotateCcw size={16} />}
            className="normal-case text-slate-600 border-slate-300 h-[40px] w-full sm:w-auto"
          >
            Réinitialiser
          </Button>
        </div>
      </div>
    </div>
  );
}
