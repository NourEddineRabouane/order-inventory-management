import { useState } from "react";
import { Download, X, FileSpreadsheet, Check } from "lucide-react";
import { exportArticlesCsv } from "../../api/export.api";
import { useCategories } from "../../hooks/useCrudCategorie";

const ALL_COLUMNS = [
  { id: "id", label: "ID" },
  { id: "reference", label: "Référence" },
  { id: "libelle", label: "Libellé" },
  { id: "categorie", label: "Catégorie" },
  { id: "packaging", label: "Conditionnement" },
  { id: "volume", label: "Volume" },
  { id: "prix", label: "Prix (DH)" },
  { id: "stock", label: "Stock Actuel" },
  { id: "stockAlerte", label: "Stock d'Alerte" },
  { id: "status", label: "Statut" },
  { id: "dateCreation", label: "Date de création" },
];

export default function ExportArticlesModal({ isOpen, onClose }) {
  const { data: categories = [] } = useCategories();
  const [loading, setLoading] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState(
    ALL_COLUMNS.map((c) => c.id),
  );
  const [delimiter, setDelimiter] = useState(";");
  const [includeHeader, setIncludeHeader] = useState(true);
  const [filters, setFilters] = useState({
    categorieId: "",
    status: "",
    lowStockOnly: false,
    search: "",
  });

  console.log(isOpen);
  if (!isOpen) return null;

  const toggleColumn = (colId) => {
    setSelectedColumns((prev) =>
      prev.includes(colId)
        ? prev.filter((id) => id !== colId)
        : [...prev, colId],
    );
  };

  const toggleAllColumns = () => {
    if (selectedColumns.length === ALL_COLUMNS.length) {
      setSelectedColumns([]);
    } else {
      setSelectedColumns(ALL_COLUMNS.map((c) => c.id));
    }
  };

  const handleExport = async () => {
    try {
      setLoading(true);
      await exportArticlesCsv({
        categorieId: filters.categorieId ? Number(filters.categorieId) : null,
        status: filters.status || null,
        lowStockOnly: filters.lowStockOnly,
        search: filters.search || null,
        selectedColumns,
        delimiter,
        includeHeader,
      });
      onClose();
    } catch (error) {
      console.error("Échec de l'exportation CSV:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#C8102E]">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Exporter les Articles (CSV)
              </h3>
              <p className="text-xs font-medium text-slate-500">
                Personnalisez les filtres et colonnes
              </p>
            </div>
          </div>
          <button
            onClick={() => onClose()}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Section 1 : Filtres */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              1. Filtrer les données
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Catégorie
                </label>
                <select
                  value={filters.categorieId}
                  onChange={(e) =>
                    setFilters({ ...filters, categorieId: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#C8102E] focus:outline-none"
                >
                  <option value="">Toutes les catégories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.libelle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Statut
                </label>
                <select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#C8102E] focus:outline-none"
                >
                  <option value="">Tous les statuts</option>
                  <option value="DISPONIBLE">DISPONIBLE</option>
                  <option value="INDISPONIBLE">INDISPONIBLE</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                <span className="text-sm font-medium text-slate-700">
                  Exporter uniquement le stock d'alerte
                </span>
                <input
                  type="checkbox"
                  checked={filters.lowStockOnly}
                  onChange={(e) =>
                    setFilters({ ...filters, lowStockOnly: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-[#C8102E] focus:ring-[#C8102E]"
                />
              </div>
            </div>
          </div>

          {/* Section 2 : Colonnes à exporter */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                2. Colonnes incluses
              </h4>
              <button
                onClick={toggleAllColumns}
                className="text-xs font-semibold text-[#C8102E] hover:underline"
              >
                {selectedColumns.length === ALL_COLUMNS.length
                  ? "Tout décocher"
                  : "Tout cocher"}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ALL_COLUMNS.map((col) => {
                const checked = selectedColumns.includes(col.id);
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => toggleColumn(col.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                      checked
                        ? "border-[#C8102E]/30 bg-red-50/50 text-[#C8102E]"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded border ${checked ? "border-[#C8102E] bg-[#C8102E] text-white" : "border-slate-300 bg-white"}`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </div>
                    {col.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3 : Format de fichier */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              3. Options de format
            </h4>
            <div className="flex items-center gap-6 text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="radio"
                  name="delimiter"
                  value=";"
                  checked={delimiter === ";"}
                  onChange={() => setDelimiter(";")}
                  className="text-[#C8102E] focus:ring-[#C8102E]"
                />
                Point-virgule ( ; ){" "}
                <span className="text-xs text-slate-400">(Excel FR)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="radio"
                  name="delimiter"
                  value=","
                  checked={delimiter === ","}
                  onChange={() => setDelimiter(",")}
                  className="text-[#C8102E] focus:ring-[#C8102E]"
                />
                Virgule ( , ){" "}
                <span className="text-xs text-slate-400">(Standard)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4 bg-slate-50">
          <button
            onClick={() => onClose()}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200"
          >
            Annuler
          </button>
          <button
            onClick={handleExport}
            disabled={loading || selectedColumns.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C8102E] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#C8102E]/20 hover:bg-[#a80d26] disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {loading ? "Génération..." : "Télécharger CSV"}
          </button>
        </div>
      </div>
    </div>
  );
}
