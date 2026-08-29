import { useState, useEffect } from "react";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { Upload, Plus, ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import toast from "react-hot-toast";

import useClients from "../hooks/useClients";
import ClientCard from "../components/clients/ClientCard";
import ClientFilters from "../components/clients/ClientFilters";
import EmptyState from "../components/EmptyState";
import CreateClientDialog from "../components/clients/CreateClientDialog";
import EditClientDialog from "../components/clients/EditClientDialog";
import { useDialogStore } from "../store/dialogueStore";
import { useExportStore } from "../store/export.store";
import ExportClientModal from "../components/exports/ExportClientModal";

export default function Clients() {
  const [filters, setFilters] = useState({
    status: "all",
    search: "",
  });
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error } = useClients({
    filter: filters.status,
    search: filters.search,
    page,
  });

  const openCreate = useDialogStore((s) => s.openCreate);

  const clients = data?.clients ?? [];
  const totalClients = data?.totalElements;
  const totalPages = data?.totalPages ?? 0;

  useEffect(() => {
    if (error) {
      toast.error(error?.message);
    }
  }, [error]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1); // Réinitialise la pagination lors d'un changement de filtre
  };

  // Export clients
  const exportClientsOpen = useExportStore((s) => s.exportClientsOpen);
  const openExportClients = useExportStore((s) => s.openExportClients);
  const closeExportClients = useExportStore((s) => s.closeExportClients);

  return (
    <>
      <CreateClientDialog />
      <EditClientDialog />

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <div className="mb-6">
            <Typography variant="h4" className="font-bold text-slate-800 mb-1">
              Nos Clients
            </Typography>
            <p className="text-slate-500 text-sm">
              {totalClients ?? 0} clients enregistrés — comptes créés et gérés
              par l'administrateur
            </p>
          </div>
          <Box
            sx={{
              display: "flex",
              gap: 1.5,
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <Button
              variant="outlined"
              startIcon={<Upload size={16} />}
              fullWidth={{ xs: true, sm: false }}
              sx={{
                borderRadius: 1.5,
                borderColor: "#e5e7eb",
                bgcolor: "white",
                color: "#374151",
                textTransform: "none",
                fontWeight: 500,
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                "&:hover": { bgcolor: "#f9fafb" },
              }}
              onClick={() => openExportClients()}
            >
              Exporter en CSV
            </Button>
            <Button
              variant="contained"
              startIcon={<Plus size={16} />}
              fullWidth={{ xs: true, sm: false }}
              sx={{
                borderRadius: 1.5,
                bgcolor: "#dc2626",
                color: "white",
                textTransform: "none",
                fontWeight: 500,
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                "&:hover": { bgcolor: "#b91c1c" },
              }}
              onClick={() => openCreate()}
            >
              CRÉER UN CLIENT
            </Button>
          </Box>
        </Box>

        {/* NOUVEAUX FILTRES & RECHERCHE */}
        <ClientFilters filters={filters} onChange={handleFilterChange} />

        {/* Grid des cartes */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
              xl: "repeat(4, 1fr)",
            },
            gap: 2.5,
            minHeight: 200,
          }}
        >
          {clients && clients.length > 0 ? (
            clients.map((client) => (
              <ClientCard key={client.id} client={client} />
            ))
          ) : (
            <EmptyState
              title="Aucun client trouvé"
              description="Aucun client ne correspond à vos critères de recherche. Essayez de modifier vos filtres."
              icon={SearchX}
              showAction={true}
              actionLabel="Créer un client"
              onAction={() => openCreate()}
            />
          )}
        </Box>

        {/* Pagination (inchangée) */}
        {/* ... */}
      </Box>
      <ExportClientModal
        isOpen={exportClientsOpen}
        onClose={closeExportClients}
      />
    </>
  );
}
