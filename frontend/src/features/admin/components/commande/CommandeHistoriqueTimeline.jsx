import { CircularProgress, Typography } from "@mui/material";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import { useCommandeHistorique } from "../../hooks/useCrudCommandes";
import { formatDate } from "../../../../lib/date";
import CommandeStatusChip from "./CommandeStatusChip";

export default function CommandeHistoriqueTimeline({ commandeId }) {
  const {
    data: historique,
    isLoading,
    isError,
  } = useCommandeHistorique(commandeId);

  if (isLoading) {
    return (
      <div className="flex justify-center p-4">
        <CircularProgress size={24} />
      </div>
    );
  }

  if (isError || !historique || historique.length === 0) {
    return (
      <Typography
        variant="body2"
        color="text.secondary"
        className="italic text-center py-2"
      >
        Aucun historique disponible pour cette commande.
      </Typography>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-4">
        <HistoryRoundedIcon className="text-slate-500" />
        <h3 className="text-md font-extrabold text-slate-800">
          Historique et Traçabilité
        </h3>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-3 pl-4 space-y-4">
        {historique.map((item) => (
          <div key={item.id} className="relative">
            {/* Puce / Indicateur */}
            <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />

            <div className="flex flex-col gap-1 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700">
                  {item.effectuePar ? `Par ${item.effectuePar}` : "Système"}
                </span>
                <span className="text-slate-400">
                  {formatDate(item.dateTransition)}
                </span>
              </div>

              <div className="flex items-center gap-2 my-1">
                {item.ancienStatut && (
                  <>
                    <CommandeStatusChip status={item.ancienStatut} />
                    <span className="text-slate-400 font-bold">→</span>
                  </>
                )}
                <CommandeStatusChip status={item.nouveauStatut} />
              </div>

              {item.motif && (
                <p className="mt-1 text-slate-600 bg-white p-2 rounded border border-slate-100 italic">
                  « {item.motif} »
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
