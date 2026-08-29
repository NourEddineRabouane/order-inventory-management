import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CommandeStatusChip from "./CommandeStatusChip";
import CommandeActions from "./CommandeActions";
import { CommandesTableSkeleton } from "./CommandeSkeleton";
import { formatDateShort, formatMontant } from "../../utils/commande.utils";


export default function CommandesTable({
  commandes,
  isLoading,
  isFetching,
  onView,
  onValidate,
  onCancel,
  processingId,
}) {
  return (
    <TableContainer
      component={Paper}
      className="border border-slate-200 shadow-sm"
    >
      <Table size="small" className="min-w-[700px]">
        <TableHead>
          <TableRow className="bg-slate-50">
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider">
              Référence
            </TableCell>
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider">
              Client
            </TableCell>
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider">
              Date
            </TableCell>
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider">
              Statut
            </TableCell>
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-center">
              Lignes
            </TableCell>
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-right">
              Montant
            </TableCell>
            <TableCell className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-right">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <CommandesTableSkeleton />
          ) : commandes.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center py-8 text-slate-400"
              >
                Aucune donnée
              </TableCell>
            </TableRow>
          ) : (
            commandes.map((cmd) => (
              <TableRow
                key={cmd.id}
                className={`hover:bg-slate-50 transition-colors ${isFetching ? "opacity-60" : ""}`}
              >
                <TableCell className="font-medium text-slate-700">
                  #{cmd.reference}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-700">
                      {cmd.clientNomSociete || "-"}
                    </span>
                    {cmd.clientNomComplet && (
                      <span className="text-xs text-slate-400">
                        {cmd.clientNomComplet}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-slate-600 whitespace-nowrap">
                  {formatDateShort(cmd.dateCreation)}
                </TableCell>
                <TableCell>
                  <CommandeStatusChip status={cmd.status} />
                </TableCell>
                <TableCell className="text-center text-sm text-slate-600">
                  {cmd.nombreLignes}
                </TableCell>
                <TableCell className="text-right font-medium text-slate-700 whitespace-nowrap">
                  {formatMontant(cmd.montantTotal)}
                </TableCell>
                <TableCell className="text-right">
                  <CommandeActions
                    status={cmd.status}
                    onView={() => onView(cmd.id)}
                    onValidate={() => onValidate(cmd.id, cmd.reference)}
                    onCancel={() => onCancel(cmd.id, cmd.reference)}
                    isProcessing={processingId === cmd.id}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
