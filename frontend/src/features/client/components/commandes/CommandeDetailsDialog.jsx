import {
  Button,
  Dialog,
  DialogContent,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import CommandeStatusChip from "./CommandeStatusChip";
import { formatDate } from "../../../../lib/date";
import CommandeHistorique from "./CommandeHistorique";
import { useCancelCommande, useGetInvoice } from "../../hooks/useCommandes";
import AnnulerCommandeDialog from "./AnnulerCommandeDialog";
import { useState } from "react";

export default function CommandeDetailsDialog({ commande, open, onClose }) {
  const { mutate: cancelCommande, isLoading: isCancelling } =
    useCancelCommande();

  // Assurez-vous que useGetInvoice renvoie la réponse API en format "blob" ou "arraybuffer"
  const { data: invoice, isLoading: isInvoiceLoading } = useGetInvoice(
    commande?.id,
  );

  const [openCancelDialog, setOpenCancelDialog] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  if (!commande) return null;

  const isValidated = commande.status === "VALIDEE";
  const canCancel = commande.status === "EN_ATTENTE";

  const handleConfirmCancel = (motif) => {
    cancelCommande({ commandeId: commande.id, motif });
    setOpenCancelDialog(false);
  };

  // Fonction pour déclencher le téléchargement du PDF
  const handleDownloadInvoice = () => {
    if (!invoice) return;

    const blob = new Blob([invoice], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", `Facture_Commande_${commande.id}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={isMobile}
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "1rem", // 16px
          margin: "1rem",
        },
      }}
    >
      <DialogContent className="p-6 sm:p-8">
        {/* En-tête : Titre + Statut + Bouton Fermer */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center gap-4 mb-1">
              <div className="">
                <h2 className="text-2xl font-black text-gray-900">Commande</h2>
                <span className="text-gray-700">#{commande.reference}</span>
              </div>
              <CommandeStatusChip status={commande.status} />
            </div>
            <p className="text-sm font-medium text-gray-500">
              Passée le {formatDate(commande.dateCreation)}
            </p>
          </div>
          <IconButton
            onClick={onClose}
            className="bg-gray-50 hover:bg-gray-100"
          >
            <CloseRoundedIcon />
          </IconButton>
        </div>

        {/* Stepper d'avancement personnalisé en HTML/Tailwind */}
        {commande.status !== "ANNULEE" && (
          <div className="flex items-center justify-center w-full my-8 px-4">
            {/* Etape 1 : En attente */}
            <div className="flex flex-col items-center relative z-10">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold bg-[var(--color-second,#3B82F6)] shadow-sm">
                1
              </div>
              <span className="text-sm font-bold text-gray-900 mt-2 absolute top-8 whitespace-nowrap">
                En attente
              </span>
            </div>

            {/* Ligne de connexion */}
            <div
              className={`flex-1 h-[2px] mx-2 transition-colors duration-300 ${
                isValidated ? "bg-blue-400" : "bg-gray-200"
              }`}
            />

            {/* Etape 2 : Validée */}
            <div className="flex flex-col items-center relative z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-sm transition-colors duration-300 ${
                  isValidated
                    ? "bg-blue-400 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                2
              </div>
              <span
                className={`text-sm font-bold mt-2 absolute top-8 whitespace-nowrap transition-colors duration-300 ${
                  isValidated ? "text-gray-900" : "text-gray-400"
                }`}
              >
                Validée
              </span>
            </div>
          </div>
        )}

        <hr className="my-8 border-gray-200" />

        {/* Liste détaillée des produits */}
        <div className="flex items-center gap-2 mb-5">
          <ReceiptLongOutlinedIcon className="text-gray-500" />
          <h3 className="text-lg font-extrabold text-gray-900">
            Articles commandés ({commande.lignes?.length})
          </h3>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          {commande.lignes?.map((ligne) => (
            <div
              key={ligne.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200"
            >
              <div className="flex justify-between items-center gap-4">
                <div>
                  <p className="font-extrabold text-[var(--color-third,#1e293b)]">
                    {ligne.article?.libelle}
                  </p>
                  <p className="text-sm font-medium text-gray-500 mt-1">
                    Pack : {ligne?.pack?.quantite} {ligne?.article?.format}
                  </p>
                  <p className="text-sm font-medium text-gray-500">
                    {ligne.pack?.prix?.toFixed(2)} DH × {ligne.quantite}
                  </p>
                </div>

                <p className="font-black text-[var(--color-third,#1e293b)] whitespace-nowrap text-right">
                  {Number(ligne.prixTotal ?? 0).toFixed(2)} DH
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Récapitulatif Financier façon "Ticket de caisse" */}
        <div className="p-5 sm:p-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 mb-6">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-500">Sous-total</span>
              <span className="font-bold text-gray-900">
                {Number(commande.total ?? 0).toFixed(2)} DH
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-500">
                Frais de livraison
              </span>
              <span className="font-extrabold text-green-600">Gratuite</span>
            </div>

            <hr className="my-2 border-dashed border-slate-300" />

            <div className="flex justify-between items-center">
              <span className="text-lg font-extrabold text-gray-900">
                Total TTC
              </span>
              <span className="text-2xl font-black text-[var(--color-second,#3B82F6)]">
                {Number(commande.total ?? 0).toFixed(2)} DH
              </span>
            </div>
          </div>
        </div>

        {/* Bouton de Téléchargement de la Facture (Affiché si validée) */}
        {isValidated && (
          <div className="mb-6">
            <Button
              fullWidth
              variant="contained"
              startIcon={<PictureAsPdfOutlinedIcon />}
              onClick={handleDownloadInvoice}
              disabled={!invoice || isInvoiceLoading}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 700,
                py: 1,
                backgroundColor: "var(--color-second, #3B82F6)",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                  backgroundColor: "#2563EB",
                },
              }}
            >
              {isInvoiceLoading
                ? "Génération en cours..."
                : "Télécharger la facture"}
            </Button>
          </div>
        )}

        {/* Bouton d'annulation (si la commande est en attente) */}
        {canCancel && (
          <div className="mb-6">
            <Button
              fullWidth
              variant="outlined"
              color="error"
              startIcon={<CancelOutlinedIcon />}
              onClick={() => setOpenCancelDialog(true)}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 700,
                py: 1,
              }}
            >
              Annuler la commande
            </Button>
          </div>
        )}

        <CommandeHistorique commandeId={commande.id} />

        <AnnulerCommandeDialog
          open={openCancelDialog}
          onClose={() => setOpenCancelDialog(false)}
          onConfirm={handleConfirmCancel}
          isLoading={isCancelling}
        />
      </DialogContent>
    </Dialog>
  );
}
