import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { Box, Button, Pagination, Skeleton } from "@mui/material";
import { DeleteIcon, EditIcon, SquarePen, Trash2 } from "lucide-react";
import { useArticleDialogStore } from "../../store/article.store";
import UpdateArticleDialog from "./UpdateArticleDialog";

const columns = [
  { id: "reference", label: "Reference", minWidth: 170 },
  { id: "libelle", label: "Libellé", minWidth: 170 },
  { id: "categorie", label: "Catégorie", minWidth: 170 },
  { id: "format", label: "Format", minWidth: 170 },
  { id: "prix", label: "Prix", minWidth: 170 },
  // { id: "stock", label: "Stock", minWidth: 170 },
  { id: "status", label: "Status", minWidth: 170 },
  { id: "actions", label: "Actions", minWidth: 170 },
];

const ArticlesTable = ({
  articles,
  currentPage,
  rowsPerPage,
  totalArticles,
  totalPages,
  handlePagination,
  handleRowsPerPage,
  isLoading,
}) => {
  const handleChangePage = (event, newPage) => {
    handlePagination(newPage);
  };

  const handleChangeRowsPerPage = (num) => {
    handleRowsPerPage(num);
  };

  // format = volume + packaging
  const format = (article) => {
    return `${article.volume} ${article.packaging}`;
  };

  // Status
  const status = (s) => {
    if (s === "DISPONIBLE")
      return (
        <span className="bg-green-500 text-white px-2 py-1 rounded">
          Disponible
        </span>
      );
    return (
      <span className="bg-red-500 text-white px-2 py-1 rounded">
        Indisponible
      </span>
    );
  };

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  sx={{
                    minWidth: column.minWidth,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--color-ink-soft)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    backgroundColor: "#d9d9d9",
                    py: 1.5,
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow className="w-full">
                <TableCell
                  className="animate-ping bg-line"
                  colSpan={columns.length}
                ></TableCell>
              </TableRow>
            ) : (
              <>
                {articles.map((article) => {
                  return (
                    <TableRow
                      hover
                      role="checkbox"
                      tabIndex={-1}
                      key={article.id}
                    >
                      {columns.map((column) => {
                        if (column.id === "format") {
                          return (
                            <TableCell key={column.id} align={column.align}>
                              {format(article)}
                            </TableCell>
                          );
                        }
                        if (column.id === "status") {
                          return (
                            <TableCell key={column.id} align={column.align}>
                              {status(article.status)}
                            </TableCell>
                          );
                        }
                        if (column.id === "actions") {
                          return (
                            <ActionCell
                              key={column.id}
                              articleId={article.id}
                              align={column.align}
                            />
                          );
                        }
                        const value = article[column.id];
                        return (
                          <TableCell key={column.id} align={column.align}>
                            {column.format && typeof value === "number"
                              ? column.format(value)
                              : value}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
              </>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Custom pagination*/}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Articles par page</span>
          <select
            value={rowsPerPage}
            onChange={(event) =>
              handleChangeRowsPerPage(Number(event.target.value))
            }
          >
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handleChangePage}
          />
        </div>
      </div>
    </Paper>
  );
};

function ActionCell({ articleId, align }) {
  const openUpdate = useArticleDialogStore((s) => s.openUpdate);
  const openDelete = useArticleDialogStore((s) => s.openDelete);

  return (
    <TableCell align={align}>
      <Button variant="ghost" size="sm" onClick={() => openUpdate(articleId)}>
        <SquarePen size={16} />
      </Button>

      <Button variant="ghost" size="sm" onClick={() => openDelete(articleId)}>
        <Trash2 size={16} />
      </Button>
    </TableCell>
  );
}

export default ArticlesTable;
