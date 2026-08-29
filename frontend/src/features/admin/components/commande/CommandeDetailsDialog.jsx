import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { X, User, MapPin, Phone, Calendar, Boxes } from "lucide-react";
import CommandeStatusChip from "./CommandeStatusChip";
// is Mobile from material-ui
import { useMediaQuery } from "@mui/material";

import {
  // formatDate,
  formatMontant,
  parseApiError,
} from "../../utils/commande.utils";
import { useAdminCommande } from "../../hooks/useCrudCommandes";

import { formatDate } from "../../../../lib/date";
import CommandeHistoriqueTimeline from "./CommandeHistoriqueTimeline";

export default function CommandeDetailsDialog({
  open,
  commandeId,
  onClose,
  onValidate,
  onCancel,
}) {
  const {
    data: commande,
    isLoading,
    isError,
    error,
  } = useAdminCommande(commandeId);

  const isMobile = useMediaQuery("(max-width: 600px)");

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth fullScreen>
      <DialogTitle className="flex items-center justify-between pr-8">
        <span className="text-lg font-semibold text-slate-800">
          {isLoading ? "Chargement..." : `Commande #${commande?.reference}`}
        </span>
        <IconButton onClick={onClose} size="small" className="text-slate-400">
          <X size={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent className="pb-6">
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <CircularProgress size={32} className="text-[var(--color-main)]" />
          </div>
        )}

        {isError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
            {parseApiError(error)}
          </div>
        )}

        {commande && (
          <div className="space-y-6">
            {/* En-tête : Statut + Dates */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CommandeStatusChip status={commande.status} />

                {commande.stockDeduit && (
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                    Stock déduit
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {/* day of the week , month in french year hour:minute */}
                  Créée le{" "}
                  {formatDate(commande.dateCreation, "dd/MM/yyyy HH:mm")}
                </span>
                {commande.dateValidation && (
                  <span className="flex items-center gap-1">
                    <CheckIcon size={14} />
                    Validée le{" "}
                    {formatDate(commande.dateValidation, "dd/MM/yyyy HH:mm")}
                  </span>
                )}
              </div>
            </div>

            <Divider className="border-slate-100" />

            {/* Si la commande est annulée, afficher le motif */}
            {commande.status === "ANNULEE" && (
              <>
                <div className="text-xs bg-red-50 text-red-700 px-2 py-1.5 rounded border border-red-200 flex flex-col gap-1">
                  <div>
                    Annulee par {commande.annuleePar} a cause de:{" "}
                    {commande.motif}
                  </div>
                  <div>Le {formatDate(commande.dateAnnulation)}</div>
                </div>
              </>
            )}
            <Divider className="border-slate-100" />

            {/* Section Client */}
            <div className="lg:flex lg:gap-3 lg:items-center lg:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <User size={16} /> Client
                </h3>
                <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Société</p>
                    <p className="text-sm font-medium text-slate-800">
                      {commande.client?.nomSociete || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Contact</p>
                    <p className="text-sm text-slate-700">
                      {commande.client?.prenom} {commande.client?.nom}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Email</p>
                    <p className="text-sm text-slate-700">
                      {commande.client?.email || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Téléphone</p>
                    <p className="text-sm text-slate-700 flex items-center gap-1">
                      <Phone size={12} /> {commande.client?.telephone || "-"}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs text-slate-400 mb-0.5">Adresse</p>
                    <p className="text-sm text-slate-700 flex items-center gap-1">
                      <MapPin size={12} /> {commande.client?.adresse || "-"},{" "}
                      {commande.client?.ville || "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Section Articles */}
              {/* if it's a mobile the items are displayed in a single column */}
              {isMobile ? (
                <div className="space-y-3 mt-3">
                  <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Boxes size={16} /> Articles commandés
                  </h3>

                  {commande.lignes?.map((ligne) => (
                    <div
                      key={ligne.id}
                      className="border border-slate-200 rounded-lg p-4 bg-white shadow-sm space-y-3"
                    >
                      {/* En-tête de l'article */}
                      <div className="pb-2 border-b border-slate-100">
                        <p className="text-sm font-semibold text-slate-800">
                          {ligne.articleLibelle}
                        </p>
                        <p className="text-xs text-slate-400">
                          {ligne.articleCategorie}
                        </p>
                      </div>

                      {/* Grille : Colonne 1 = Labels | Colonne 2 = Valeurs */}
                      <div className="grid grid-cols-2 gap-y-2 text-xs">
                        {/* Conditionnement */}
                        <span className="text-slate-500 font-medium">
                          Conditionnement
                        </span>
                        <span className="text-slate-800 text-right">
                          {ligne.packDescription}
                          {ligne.packQuantity > 1 && (
                            <span className="text-slate-400 block text-[10px]">
                              ({ligne.quantiteUnitesTotal} unités)
                            </span>
                          )}
                        </span>

                        {/* Quantité */}
                        <span className="text-slate-500 font-medium">
                          Quantité
                        </span>
                        <span className="text-slate-800 text-right font-medium">
                          {ligne.quantite}
                        </span>

                        {/* Prix unitaire */}
                        <span className="text-slate-500 font-medium">
                          Prix unit.
                        </span>
                        <span className="text-slate-800 text-right">
                          {formatMontant(ligne.prixUnitaire)}
                        </span>

                        {/* Sous-total */}
                        <span className="text-slate-500 font-semibold pt-2 border-t border-slate-100">
                          Sous-total
                        </span>
                        <span className="text-slate-900 text-right font-bold pt-2 border-t border-slate-100 text-sm">
                          {formatMontant(ligne.sousTotal)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="max-lg:mt-3">
                  <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Boxes size={16} /> Articles commandés
                  </h3>
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="grid grid-cols-12 gap-2 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-500 uppercase">
                      <div className="col-span-4">Article</div>
                      <div className="col-span-2">Conditionnement</div>
                      <div className="col-span-2 text-center">Qté</div>
                      <div className="col-span-2 text-right">Prix unit.</div>
                      <div className="col-span-2 text-right">Sous-total</div>
                    </div>

                    {commande.lignes?.map((ligne) => (
                      <div
                        key={ligne.id}
                        className="grid grid-cols-12 gap-2 px-4 py-3 border-t border-slate-100 items-center"
                      >
                        <div className="col-span-4">
                          <p className="text-sm font-medium text-slate-800">
                            {ligne.articleLibelle}
                          </p>
                          <p className="text-xs text-slate-400">
                            {ligne.articleCategorie}
                          </p>
                        </div>
                        <div className="col-span-2 text-sm text-slate-600">
                          {ligne.packDescription}
                          {ligne.packQuantity > 1 && (
                            <span className="text-xs text-slate-400 block">
                              ({ligne.quantiteUnitesTotal} unités)
                            </span>
                          )}
                        </div>
                        <div className="col-span-2 text-center text-sm text-slate-700 font-medium">
                          {ligne.quantite}
                        </div>
                        <div className="col-span-2 text-right text-sm text-slate-600">
                          {formatMontant(ligne.prixUnitaire)}
                        </div>
                        <div className="col-span-2 text-right text-sm font-semibold text-slate-800">
                          {formatMontant(ligne.sousTotal)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Totaux */}
            <div className="flex flex-col items-end gap-1 pt-2">
              <div className="flex items-center gap-4 text-sm">
                <span className="text-slate-500">Total calculé :</span>
                <span className="font-medium text-slate-700">
                  {formatMontant(commande.montantCalcule)}
                </span>
              </div>
              <div className="flex items-center gap-4 text-lg">
                <span className="text-slate-600 font-medium">
                  Montant total :
                </span>
                <span className="font-bold text-slate-800]">
                  {formatMontant(commande.montantTotal)}
                </span>
              </div>
              {commande.montantTotal !== commande.montantCalcule && (
                <p className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200 mt-1">
                  ⚠️ Écart détecté entre le montant enregistré et le calcul
                  actuel.
                </p>
              )}
            </div>

            {/* Actions */}
            {commande.status === "EN_ATTENTE" && (
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <Button
                  onClick={() => onCancel(commande.id)}
                  variant="outlined"
                  color="error"
                  className="normal-case"
                >
                  Annuler la commande
                </Button>
                <Button
                  onClick={() => onValidate(commande.id)}
                  variant="contained"
                  className="normal-case bg-emerald-600 hover:bg-emerald-700"
                >
                  Valider la commande
                </Button>
              </div>
            )}
          </div>
        )}

        <CommandeHistoriqueTimeline commandeId={commande?.id} />
      </DialogContent>
    </Dialog>
  );
}

function CheckIcon({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
