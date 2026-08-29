import { useState } from "react";
import { Download, X, Users, Check } from "lucide-react";
import { exportClientsCsv } from "../../api/export.api";

const ALL_COLUMNS = [
  { id: "id", label: "ID" },
  { id: "nom", label: "Nom" },
  { id: "prenom", label: "Prénom" },
  { id: "email", label: "Email" },
  { id: "nomSociete", label: "Société" },
  { id: "telephone", label: "Téléphone" },
  { id: "ville", label: "Ville" },
  { id: "adresse", label: "Adresse" },
  { id: "status", label: "Statut Compte" },
  { id: "dateCreation", label: "Date de création" },
];

export default function ExportClientModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState(
    ALL_COLUMNS.map((c) => c.id)
  );
  const [delimiter, setDelimiter] = useState(";");
  const [includeHeader, setIncludeHeader] = useState(true);
  const [filters, setFilters] = useState({
    ville: "",
    status: "",
    search: "",
  });

  if (!isOpen) return null;

  const toggleColumn = (colId) => {
    setSelectedColumns((prev) =>
      prev.includes(colId)
        ? prev.filter((id) => id !== colId)
        : [...prev, colId]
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
      await exportClientsCsv({
        ville: filters.ville || null,
        status: filters.status || null,
        search: filters.search || null,
        selectedColumns,
        delimiter,
        includeHeader,
      });
      onClose();
    } catch (error) {
      console.error("Échec de l'exportation CSV des clients:", error);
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
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Exporter les Clients (CSV)
              </h3>
              <p className="text-xs font-medium text-slate-500">
                Sélectionnez les filtres et les colonnes à exporter
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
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
                  Recherche
                </label>
                <input
                  type="text"
                  placeholder="Nom, email, téléphone..."
                  value={filters.search}
                  onChange={(e) =>
                    setFilters({ ...filters, search: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ville
                </label>
                <input
                  type="text"
                  placeholder="Ex: Agadir, Casablanca..."
                  value={filters.ville}
                  onChange={(e) =>
                    setFilters({ ...filters, ville: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Statut Utilisateur
                </label>
                <select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
                >
                  <option value="">Tous les statuts</option>
                  <option value="ACTIF">ACTIF</option>
                  <option value="INACTIF">INACTIF</option>
                  <option value="BLOQUE">BLOQUE</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2 : Colonnes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                2. Colonnes incluses
              </h4>
              <button
                onClick={toggleAllColumns}
                className="text-xs font-semibold text-blue-600 hover:underline"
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
                        ? "border-blue-500/30 bg-blue-50/50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded border ${
                        checked
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </div>
                    {col.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3 : Delimiteur */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              3. Format
            </h4>
            <div className="flex items-center gap-6 text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="radio"
                  name="delimiter_client"
                  value=";"
                  checked={delimiter === ";"}
                  onChange={() => setDelimiter(";")}
                  className="text-blue-600 focus:ring-blue-600"
                />
                Point-virgule ( ; ){" "}
                <span className="text-xs text-slate-400">(Excel FR)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="radio"
                  name="delimiter_client"
                  value=","
                  checked={delimiter === ","}
                  onChange={() => setDelimiter(",")}
                  className="text-blue-600 focus:ring-blue-600"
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
            onClick={onClose}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200"
          >
            Annuler
          </button>
          <button
            onClick={handleExport}
            disabled={loading || selectedColumns.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {loading ? "Génération..." : "Télécharger CSV"}
          </button>
        </div>
      </div>
    </div>
  );
}
