import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { Search, RotateCcw } from "lucide-react";
import { useDebounce } from "../../hooks/useDebounce";

const STATUS_OPTIONS = [
  { value: "", label: "Tous les statuts" },
  { value: "EN_ATTENTE", label: "En attente" },
  { value: "VALIDEE", label: "Validée" },
  { value: "ANNULEE", label: "Annulée" },
];

export default function CommandeFilters({ filters, onChange }) {
  // État local pour la recherche texte (debounce)
  const [searchInput, setSearchInput] = useState(
    filters.commandeReference || undefined,
  );
  const debouncedSearch = useDebounce(searchInput, 800);

  // Synchronise le debounce vers le filtre parent
  useEffect(() => {
    if (!debouncedSearch) {
      onChange({ commandeReference: undefined });
      return;
    }
    const val = debouncedSearch.trim();
    onChange({
      commandeReference: val,
    });
  }, [debouncedSearch]);

  const handleReset = () => {
    setSearchInput("");
    onChange({
      status: "",
      commandeReference: "",
      nomSociete: "",
      emailClient: "",
      dateDebut: "",
      dateFin: "",
    });
  };

  const hasActiveFilters =
    filters.status ||
    filters.commandeReference ||
    filters.nomSociete ||
    filters.emailClient ||
    filters.dateDebut ||
    filters.dateFin;

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 mb-4">
      <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-end">
        {/* Recherche N° commande */}
        <div className="w-full lg:w-48">
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Référence
          </label>
          <TextField
            placeholder="Ex: CMD-20260802-0001243"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <Search size={16} className="text-slate-400 mr-2" />
              ),
            }}
            className="bg-slate-50"
          />
        </div>

        {/* Statut */}
        <div className="w-full lg:w-44">
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Statut
          </label>
          <TextField
            select
            value={filters.status || ""}
            onChange={(e) => onChange({ status: e.target.value || undefined })}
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

        {/* Nom société */}
        <div className="w-full lg:w-56">
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Nom société
          </label>
          <TextField
            placeholder="Rechercher..."
            value={filters.nomSociete || ""}
            onChange={(e) =>
              onChange({ nomSociete: e.target.value || undefined })
            }
            size="small"
            fullWidth
            className="bg-slate-50"
          />
        </div>

        {/* Email client */}
        <div className="w-full lg:w-56">
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Email client
          </label>
          <TextField
            placeholder="client@exemple.com"
            value={filters.emailClient || ""}
            onChange={(e) =>
              onChange({ emailClient: e.target.value || undefined })
            }
            size="small"
            fullWidth
            className="bg-slate-50"
          />
        </div>

        {/* Dates */}
        <div className="w-full lg:w-auto flex gap-2">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Du
            </label>
            <TextField
              type="date"
              value={filters.dateDebut || ""}
              onChange={(e) =>
                onChange({ dateDebut: e.target.value || undefined })
              }
              size="small"
              className="bg-slate-50"
              InputLabelProps={{ shrink: true }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Au
            </label>
            <TextField
              type="date"
              value={filters.dateFin || ""}
              onChange={(e) =>
                onChange({ dateFin: e.target.value || undefined })
              }
              size="small"
              className="bg-slate-50"
              InputLabelProps={{ shrink: true }}
            />
          </div>
        </div>

        {/* Reset */}
        <div className="w-full lg:w-auto flex justify-end lg:justify-start">
          <Button
            onClick={handleReset}
            disabled={!hasActiveFilters}
            variant="outlined"
            size="small"
            startIcon={<RotateCcw size={16} />}
            className="normal-case text-slate-600 border-slate-300"
          >
            Réinitialiser
          </Button>
        </div>
      </div>
    </div>
  );
}
