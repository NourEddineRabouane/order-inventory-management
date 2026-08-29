import { useState } from "react";

import { Box, CircularProgress, Grid, Typography } from "@mui/material";

import { useCatalogueArticles } from "../hooks/useArticles";

import ArticleCard from "../components/catalogue/ArticleCard";
import ArticleDetailsDialog from "../components/catalogue/ArticleDetailsDialog";
import CatalogueFilters from "../components/catalogue/CatalogueFilters";
import CatalogueHeader from "../components/catalogue/CatalogueHeader";
import EmptyCatalogue from "../components/catalogue/EmptyCatalogue";
//

import { useFilters } from "../hooks/useFilters";
import { useEffect } from "react";
import Pagination from "../components/catalogue/Pagination";
import CatalogueHero from "../components/CatalogueHero";

//
export default function Catalogue() {
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    categorieId: null,
    packagingId: null,
    volumeId: null,
  });

  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    });

    return () => clearTimeout(timer);
  }, [filters.search]);

  const [selectedArticle, setSelectedArticle] = useState(null);

  const { data, isLoading, isError } = useCatalogueArticles({
    filters,
    page,
    size: 12,
  });
  console.log(filters);

  // Categories, Volumes, Packaging
  const { data: fetchedFilters } = useFilters({});

  const articles = data?.articles ?? [];
  const pg = data?.currentPage ?? 1;
  const totalPages = data?.totalPages ?? 1;

  const categories = fetchedFilters?.categories ?? [];
  const volumes = fetchedFilters?.volumes ?? [];
  const packagings = fetchedFilters?.packagings ?? [];

  const resetFilters = () => {
    setFilters({
      search: "",
      categorieId: null,
      packagingId: null,
      volumeId: null,
    });

    setPage(0);
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: 500,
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
    );
  }

  if (isError) {
    return (
      <Box sx={{ py: 8 }}>
        <Typography color="error">
          Impossible de charger le catalogue.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* <CatalogueHeader count={data?.totalElements} />
       */}
      <CatalogueHero />
      <CatalogueFilters
        debouncedSearch={debouncedSearch}
        filters={filters}
        onChange={(value) => {
          setFilters(value);
          setPage(0);
        }}
        categories={categories}
        packagings={packagings}
        volumes={volumes}
      />

      <Box sx={{ mt: 4 }}>
        {articles.length === 0 ? (
          <EmptyCatalogue onReset={resetFilters} />
        ) : (
          <Grid container spacing={3}>
            {articles.map((article) => (
              <Grid
                key={article.id}
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                  lg: 3,
                }}
              >
                <ArticleCard article={article} onSelect={setSelectedArticle} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Pagination */}
      <Pagination page={pg} totalPages={totalPages} setPage={setPage} />

      <ArticleDetailsDialog
        article={selectedArticle}
        open={!!selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </Box>
  );
}
