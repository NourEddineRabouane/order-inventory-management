import {
  Avatar,
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import { Plus, Search, Upload } from "lucide-react";
import { useArticles } from "../hooks/useCrudArticle";
import { useArticleDialogStore } from "../store/article.store";
import { useState } from "react";
import ArticleFilters from "../components/articles/ArticleFilters";
import CreateArticleDialog from "../components/articles/CreateArticleDialog";
import ArticlesTable from "../components/articles/ArticlesTable";
import { useEffect } from "react";
import UpdateArticleDialog from "../components/articles/UpdateArticleDialog";
import ArticlesCards from "../components/articles/ArticlesCards";
import { useExportStore } from "../store/export.store";
import ExportArticlesModal from "../components/exports/ExportArticleModal";

const Articles = () => {
  const [pagination, setPagination] = useState({ page: 1, size: 10 });
  const { page, size } = pagination;

  const [filters, setFilters] = useState({
    prix: null,
    stock: null,
    status: null,
    categorieId: null,
    packagingId: null,
    volumeId: null,
  });
  // debounced filters
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading } = useArticles({
    page,
    size,
    filters: debouncedFilters,
  });

  const openCreate = useArticleDialogStore((s) => s.openCreate);

  const articles = data?.articles ?? [];

  const totalPages = data?.totalPages ?? 1;
  const currentPage = data?.currentPage ?? 1;
  const totalArticles = data?.totalElements ?? 0;
  const rowsPerPage = size;

  const handlePagination = (newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  const handleRowsPerPage = (num) => {
    setPagination((prev) => ({ ...prev, size: num }));
  };

  // Export
  const exportArticleOpen = useExportStore((s) => s.exportArticleOpen);
  const openExportArticle = useExportStore((s) => s.openExportArticle);
  const closeExportArticle = useExportStore((s) => s.closeExportArticle);

  return (
    <>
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
              Nos Articles
            </Typography>
            <p className="text-slate-500 text-sm">
              {totalPages ?? 0} pages enregistrées — articles créés et gérés par
              l'administrateur
            </p>
          </div>

          <Box sx={{ display: "flex", gap: 1.5 }}>
            <Button
              variant="outlined"
              startIcon={<Upload size={16} />}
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
              onClick={() => openExportArticle()}
            >
              Exporter en CSV
            </Button>
            <Button
              variant="contained"
              startIcon={<Plus size={16} />}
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
              CRÉER UN ARTICLE
            </Button>
          </Box>
        </Box>

        {/* Filter tabs */}
        <ArticleFilters filters={filters} setFilters={setFilters} />

        {/* Table of articles */}
        <div className="block xl:hidden">
          <ArticlesCards
            articles={articles}
            currentPage={currentPage}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            totalArticles={totalArticles}
            handlePagination={handlePagination}
            handleRowsPerPage={handleRowsPerPage}
            isLoading={isLoading}
          />
        </div>
        <div className="hidden xl:block">
          <ArticlesTable
            articles={articles}
            currentPage={currentPage}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            totalArticles={totalArticles}
            handlePagination={handlePagination}
            handleRowsPerPage={handleRowsPerPage}
            isLoading={isLoading}
          />
        </div>

        {/* Create article dialog */}
        <CreateArticleDialog />

        {/* Update article dialog */}
        <UpdateArticleDialog />

        {/* Export article dialog */}
        <ExportArticlesModal
          isOpen={exportArticleOpen}
          onClose={closeExportArticle}
        />
      </Box>
    </>
  );
};

export default Articles;
