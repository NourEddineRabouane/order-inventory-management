import Button from "@mui/material/Button";
import { PackageOpen, RotateCcw } from "lucide-react";

export default function CommandesEmpty({ hasFilters, onResetFilters }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-lg border border-slate-200">
      <PackageOpen size={48} className="text-slate-300 mb-4" />
      <h3 className="text-lg font-semibold text-slate-700 mb-1">
        {hasFilters
          ? "Aucune commande ne correspond à vos critères"
          : "Aucune commande"}
      </h3>
      <p className="text-sm text-slate-500 mb-4">
        {hasFilters
          ? "Essayez de modifier vos filtres ou votre recherche."
          : "Les commandes apparaîtront ici."}
      </p>
      {hasFilters && (
        <Button
          onClick={onResetFilters}
          variant="outlined"
          startIcon={<RotateCcw size={16} />}
          className="normal-case"
        >
          Réinitialiser les filtres
        </Button>
      )}
    </div>
  );
}
