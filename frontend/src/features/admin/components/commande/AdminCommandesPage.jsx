import Typography from "@mui/material/Typography";
import { useQueryClient } from "@tanstack/react-query";
import { parseApiError } from "../../utils/commande.utils";
import CommandesDashboard from "./CommandesDashboard";
import CommandeFilters from "./CommandeFilters";
import CommandesTable from "./CommandesTable";
import CommandesMobileList from "./CommandesMobileList";
import CommandeDetailsDialog from "./CommandeDetailsDialog";
import ConfirmCommandeActionDialog from "./ConfirmCommandeActionDialog";
import CommandesEmpty from "./CommandesEmpty";
import Pagination from "../../../client/components/catalogue/Pagination";
import {
  useAdminCommandes,
  useCancelCommande,
  useDeleteCommande,
  useValidateCommande,
} from "../../hooks/useCrudCommandes";
import { useCommandeStore } from "../../store/commande.store"; // Assurez-vous d'ajuster le chemin d'import
import toast from "react-hot-toast";

export default function AdminCommandesPage() {
  const queryClient = useQueryClient();

  // ─── Zustand Store ───
  const {
    page,
    pageSize,
    selectedCommandeId,
    detailOpen,
    confirmDialog,
    processingId,
    filters,
    motif,
    setPage,
    setFilterChange,
    resetFilters,
    setMotif,
    setProcessingId,
    openDetail,
    closeDetail,
    openConfirm,
    closeConfirm,
  } = useCommandeStore();

  const hasActiveFilters = Object.values(filters).some(Boolean);

  // ─── Data (TanStack Query) ───
  const { data, isLoading, isFetching, isError, error } = useAdminCommandes({
    page: page - 1,
    size: pageSize,
    ...filters,
  });

  const commandes = data?.content ?? [];
  const totalPages = data?.totalPages ?? 0;
  const totalElements = data?.totalElements ?? 0;

  // ─── Mutations ───
  const validateMutation = useValidateCommande();
  const cancelMutation = useCancelCommande();
  const deleteMutation = useDeleteCommande();

  const showNotification = (message, type = "success") => {
    toast[type](message, { id: `notification-${type}` });
  };

  // ─── Gestionnaire d'Actions ───
  const handleAction = async (type, id) => {
    setProcessingId(id);
    closeConfirm();

    try {
      if (type === "validate") {
        await validateMutation.mutateAsync(id);
        showNotification(`Commande #${id} validée avec succès.`);
      } else if (type === "delete") {
        await deleteMutation.mutateAsync(id);
        showNotification(`Commande #${id} supprimée.`);
      } else if (type === "cancel") {
        if (!motif.trim()) {
          showNotification("Le motif d'annulation est obligatoire.", "error");
          return;
        }
        await cancelMutation.mutateAsync({ id, motif });
        showNotification(`Commande #${id} annulée.`);
      }
      setMotif("");
    } catch (err) {
      if (err?.response?.status === 409) {
        showNotification(
          "Cette commande a été modifiée par un autre utilisateur. Les données ont été actualisées.",
          "error",
        );
        queryClient.invalidateQueries({ queryKey: ["admin-commandes"] });
      } else {
        showNotification(parseApiError(err), "error");
      }
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen p-2 md:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Typography variant="h4" className="font-bold text-slate-800 mb-1">
            Gestion des commandes
          </Typography>
          <p className="text-slate-500 text-sm">
            {totalElements > 0
              ? `${totalElements} commande(s) au total`
              : "Administration des commandes clients"}
          </p>
        </div>

        {/* Dashboard Stats */}
        <CommandesDashboard />

        {/* Filtres */}
        <CommandeFilters filters={filters} onChange={setFilterChange} />

        {/* Erreur globale */}
        {isError && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-red-700 text-sm">
            <p className="font-medium mb-1">
              Impossible de récupérer les commandes
            </p>
            <p>{parseApiError(error)}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-sm underline hover:no-underline"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Contenu : Vide ou Liste */}
        {commandes.length === 0 && !isLoading ? (
          <CommandesEmpty
            hasFilters={hasActiveFilters}
            onResetFilters={resetFilters}
          />
        ) : (
          <>
            {/* Desktop */}
            <div className="hidden xl:block">
              <CommandesTable
                commandes={commandes}
                isLoading={isLoading}
                isFetching={isFetching}
                onView={openDetail}
                onValidate={(id, reference) =>
                  openConfirm("validate", id, reference)
                }
                onCancel={(id, reference) =>
                  openConfirm("cancel", id, reference)
                }
                processingId={processingId}
              />
            </div>

            {/* Mobile */}
            <div className="xl:hidden">
              <CommandesMobileList
                commandes={commandes}
                isLoading={isLoading}
                onView={openDetail}
                onValidate={(id, reference) =>
                  openConfirm("validate", id, reference)
                }
                onCancel={(id, reference) =>
                  openConfirm("cancel", id, reference)
                }
                processingId={processingId}
                onDelete={(id, reference) =>
                  openConfirm("delete", id, reference)
                }
              />
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={(_, newPage) => setPage(newPage)}
              />
            )}
          </>
        )}
      </div>

      {/* Dialog Détails */}
      <CommandeDetailsDialog
        open={detailOpen}
        commandeId={selectedCommandeId}
        onClose={closeDetail}
        onValidate={(id) => {
          closeDetail();
          openConfirm("validate", id);
        }}
        onCancel={(id) => {
          closeDetail();
          openConfirm("cancel", id);
        }}
      />

      {/* Dialog Confirmation */}
      <ConfirmCommandeActionDialog
        open={confirmDialog.open}
        actionType={confirmDialog.type}
        commandeId={confirmDialog.id}
        reference={confirmDialog.reference}
        motif={motif}
        onMotifChange={(e) => setMotif(e.target.value)}
        onClose={closeConfirm}
        onConfirm={() => handleAction(confirmDialog.type, confirmDialog.id)}
        isLoading={
          validateMutation.isPending ||
          cancelMutation.isPending ||
          deleteMutation.isPending
        }
      />
    </div>
  );
}
