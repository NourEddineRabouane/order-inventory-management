import React from "react";
import { Paper, Pagination, Skeleton } from "@mui/material";
import { SquarePen, Trash2 } from "lucide-react";
import { useArticleDialogStore } from "../../store/article.store";

const ArticlesCards = ({
  articles,
  currentPage,
  rowsPerPage,
  totalArticles,
  totalPages,
  handlePagination,
  handleRowsPerPage,
  isLoading,
}) => {
  const openUpdate = useArticleDialogStore((s) => s.openUpdate);
  const openDelete = useArticleDialogStore((s) => s.openDelete);

  const format = (article) => `${article.volume} ${article.packaging}`;

  const renderStatus = (status) => {
    if (status === "DISPONIBLE") {
      return (
        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded">
          Disponible
        </span>
      );
    }
    return (
      <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-0.5 rounded">
        Indisponible
      </span>
    );
  };

  const handleChangePage = (event, newPage) => {
    handlePagination(newPage);
  };

  return (
    <div className="flex flex-col gap-4">
      {isLoading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((n) => (
            <Skeleton
              key={n}
              variant="rounded"
              height={140}
              className="w-full"
            />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <Paper className="p-6 text-center text-slate-500">
          Aucun article trouvé.
        </Paper>
      ) : (
        articles.map((article) => (
          <Paper
            key={article.id}
            elevation={0}
            className="p-4 border border-slate-200 rounded-xl bg-white shadow-sm flex flex-col justify-between gap-3"
          >
            {/* Header carte : Reference & Libellé & Actions */}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-800 text-base">
                  {article.libelle} {"  "}#{article.reference}
                </h3>
                <p className="text-xs text-slate-400">
                  {article.categorie || "Sans catégorie"}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => openUpdate(article.id)}
                  className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                >
                  <SquarePen size={18} />
                </button>
                <button
                  onClick={() => openDelete(article.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            {/* Corps carte : Informations sous forme de grille */}
            <div className="grid grid-cols-2 gap-2 text-xs border-t border-b border-slate-100 py-3">
              <div>
                <span className="text-slate-400 block font-medium">Format</span>
                <span className="text-slate-700 font-semibold">
                  {format(article)}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Prix</span>
                <span className="text-slate-800 font-bold text-sm">
                  {article.prix} DH
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Stock</span>
                <span className="text-slate-700 font-medium">
                  {article.stock}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium mb-1">
                  Status
                </span>
                {renderStatus(article.status)}
              </div>
            </div>

            {/* Pied de carte : ID */}
            <div className="text-[10px] text-slate-400 text-right">
              ID: #{article.id}
            </div>
          </Paper>
        ))
      )}

      {/* Control de pagination mobile */}
      <Paper
        elevation={0}
        className="flex flex-col sm:flex-row items-center justify-between p-3 gap-3 border border-slate-200 rounded-xl"
      >
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Articles par page:</span>
          <select
            value={rowsPerPage}
            onChange={(e) => handleRowsPerPage(Number(e.target.value))}
            className="border border-slate-200 rounded px-2 py-1 bg-white font-medium text-slate-700"
          >
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </div>

        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={handleChangePage}
          size="small"
          color="primary"
        />
      </Paper>
    </div>
  );
};

export default ArticlesCards;
