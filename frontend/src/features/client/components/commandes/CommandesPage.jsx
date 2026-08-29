import { useState } from "react";

import { Box, CircularProgress, Grid, Stack, Typography } from "@mui/material";

import CommandeCard from "./CommandeCard";
import CommandeDetailsDialog from "./CommandeDetailsDialog";
import CommandesEmpty from "./CommandesEmpty";

import { useMyCommandes, useStats } from "../../hooks/useCommandes";
import CommandesDashboard from "./CommandDashboard";
import CommandeFilters from "./CommandeFilters";
import Pagination from "../catalogue/Pagination";

import toast from "react-hot-toast";

export default function CommandesPage({ onCatalogue }) {
  const [selectedCommande, setSelectedCommande] = useState(null);
  const [filters, setFilters] = useState({ search: "", statut: "TOUTES" });
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useMyCommandes({
    page,
    size: 10,
    ...filters,
  });

  const totalPages = data?.totalPages ?? 1;
  
  const { data: stats } = useStats();

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  if (isError) {
    return (
      <Typography color="error">
        Impossible de récupérer vos commandes.
      </Typography>
    );
  }

  const commandes = data?.content ?? data ?? [];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" fontWeight={900} color="var(--color-third)">
          Mes commandes
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Retrouvez l'historique de vos commandes.
        </Typography>
      </Box>

      <CommandesDashboard stats={stats} />

      <CommandeFilters filters={filters} onChange={handleFilterChange} />

      {isLoading ? (
        <Box
          className="mt-4"
          sx={{
            minHeight: 400,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress
            sx={{
              color: "var(--color-second)",
            }}
          />
        </Box>
      ) : commandes.length === 0 ? (
        <CommandesEmpty onCatalogue={onCatalogue} />
      ) : (
        <>
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4"
            // spacing={2}
            // className="mt-4"
          >
            {commandes.map((commande) => (
              <CommandeCard
                key={commande.id}
                commande={commande}
                onDetails={setSelectedCommande}
              />
            ))}
          </div>
          <CommandeDetailsDialog
            commande={selectedCommande}
            open={!!selectedCommande}
            onClose={() => setSelectedCommande(null)}
          />
        </>
      )}

      {
        totalPages > 1 && <Pagination
          page={page}
          totalPages={data?.totalPages ?? 1}
          onChange={(e, newPage) => setPage(newPage)}
        />
      }
    </Box>
  );
}
