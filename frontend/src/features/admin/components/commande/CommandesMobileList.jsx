import CommandeStatusChip from "./CommandeStatusChip";
import CommandeActions from "./CommandeActions";
import { formatDateShort, formatMontant } from "../../utils/commande.utils";

export default function CommandesMobileList({
  commandes,
  isLoading,
  onView,
  onValidate,
  onCancel,
  processingId,
  onDelete,
}) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg border border-slate-200 p-4 animate-pulse"
          >
            <div className="h-4 bg-slate-200 rounded w-1/3 mb-2" />
            <div className="h-3 bg-slate-200 rounded w-2/3 mb-2" />
            <div className="h-3 bg-slate-200 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {commandes.map((cmd) => (
        <div
          key={cmd.id}
          className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm font-bold text-slate-800">
                Commande #{cmd.reference}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {cmd.clientNomSociete}
              </p>
            </div>
            <CommandeStatusChip status={cmd.status} />
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm mb-3">
            <div>
              <p className="text-xs text-slate-400">Date</p>
              <p className="text-slate-700">
                {formatDateShort(cmd.dateCreation)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Montant</p>
              <p className="text-slate-700 font-medium">
                {formatMontant(cmd.montantTotal)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Lignes</p>
              <p className="text-slate-700">{cmd.nombreLignes}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <CommandeActions
              status={cmd.status}
              onView={() => onView(cmd.id)}
              onValidate={() => onValidate(cmd.id, cmd.reference)}
              onCancel={() => onCancel(cmd.id, cmd.reference)}
              isProcessing={processingId === cmd.id}
              onDelete={() => onDelete(cmd.id, cmd.reference)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
