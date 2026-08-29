import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { Eye, CheckCircle, XCircle, Trash2 } from "lucide-react";

export default function CommandeActions({
  status,
  onView,
  onValidate,
  onCancel,
  isProcessing,
  onDelete,
}) {
  const isPending = status === "EN_ATTENTE";
  const isValidated = status === "VALIDEE";
  const isCancelled = status === "ANNULEE";

  return (
    <div className="flex items-center gap-1">
      <Tooltip title="Voir le détail">
        <IconButton onClick={onView} size="small" className="text-slate-600">
          <Eye size={18} />
        </IconButton>
      </Tooltip>

      {isPending && (
        <>
          <Tooltip title="Valider la commande">
            <Button
              onClick={onValidate}
              disabled={isProcessing}
              size="small"
              variant="contained"
              className="bg-emerald-600 hover:bg-emerald-700 normal-case text-xs"
              startIcon={<CheckCircle size={14} />}
            >
              Valider
            </Button>
          </Tooltip>
        </>
      )}
      {!isCancelled && (
        <Tooltip title="Annuler la commande">
          <Button
            onClick={onCancel}
            disabled={isProcessing}
            size="small"
            variant="contained"
            color="error"
            className="normal-case text-xs"
            startIcon={<XCircle size={14} />}
          >
            Annuler
          </Button>
        </Tooltip>
      )}

      {isCancelled && (
        <Button
          onClick={onDelete}
          disabled={isProcessing}
          size="small"
          variant="outlined"
          color="error"
          className="normal-case text-xs"
          startIcon={<Trash2 size={14} />}
        >
          Supprimer
        </Button>
      )}

      {/* {(isValidated || isCancelled) && (
        <span className="text-xs text-slate-400 italic">Aucune action</span>
      )}*/}
    </div>
  );
}
