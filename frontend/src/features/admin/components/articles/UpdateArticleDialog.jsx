import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  TextField,
  Typography,
  CircularProgress,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import { useEffect, useState } from "react";

import { useArticleDialogStore } from "../../store/article.store";

import {
  useArticle,
  useDeleteArticleImage,
  useUpdateArticle,
} from "../../hooks/useCrudArticle";

import { useCategories } from "../../hooks/useCrudCategorie";
import { useVolumes } from "../../hooks/useCrudVolumes";
import { usePackagings } from "../../hooks/useCrudPackaging";

import {
  CategorieAutoComplete,
  PackagingAutoComplete,
  VolumeAutoComplete,
} from "./ArticleFilters";

import { articleSchema } from "../../schema/article.schema";
import DeleteDialog from "../DeleteDialog";
import ArticleImageUploader from "./ArticleImageUploader";
import Packs from "./Packs";

const EMPTY_FORM = {
  reference: "",
  libelle: "",
  prix: 0,
  stock: 0,
  stockAlerte: 0,
  status: "",
  categorieId: null,
  packagingId: null,
  volumeId: null,
};

const STATUS = ["DISPONIBLE", "INDISPONIBLE"];

const UpdateArticleDialog = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [existingImages, setExistingImages] = useState([]);
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});

  const updateOpen = useArticleDialogStore((s) => s.updateOpen);
  const closeUpdate = useArticleDialogStore((s) => s.closeUpdate);
  const selectedArticleId = useArticleDialogStore((s) => s.selectedArticleId);

  const {
    data: article,
    isLoading,
    isPending,
    isError,
  } = useArticle({ id: selectedArticleId });

  const { data: categories } = useCategories();
  const { data: volumes } = useVolumes();
  const { data: packagings } = usePackagings();
  const updateArticle = useUpdateArticle();
  const deleteImageMutation = useDeleteArticleImage();

  useEffect(() => {
    if (!article) return;

    setForm({
      reference: article.reference ?? "",
      libelle: article.libelle ?? "",
      prix: article.prix ?? 0,
      stock: article.stock ?? 0,
      stockAlerte: article.stockAlerte ?? 0,
      status: article.status ?? "",

      categorieId: article.categorie?.id ?? null,
      packagingId: article.packaging?.id ?? null,
      volumeId: article.volume?.id ?? null,
    });

    setExistingImages(article.images ?? []);
    setImages([]);

    setErrors({});
  }, [article]);

  // Update form field
  const setFieldValue = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => {
      if (!prev[name]) {
        return prev;
      }

      const next = { ...prev };
      delete next[name];

      return next;
    });
  };
  // Validation
  const validate = () => {
    const result = articleSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);

      return null;
    }

    setErrors({});

    return result.data;
  };

  // Submit
  const handleSubmit = () => {
    const data = validate();

    if (!data) {
      return;
    }

    updateArticle.mutate(
      {
        id: selectedArticleId,
        article: data,
        images: images,
      },
      {
        onSuccess: () => {
          handleClose();
        },
      },
    );
  };

  const handleClose = () => {
    if (updateArticle.isPending) {
      return;
    }

    setForm(EMPTY_FORM);
    setErrors({});

    closeUpdate();
  };

  // Delete Image
  const [deleteImageOpen, setDeleteImageOpen] = useState(false);
  const [imageToDelete, setImageToDelete] = useState(null);
  console.log(deleteImageOpen);

  const handleDelete = () => {
    if (!imageToDelete) return;

    deleteImageMutation.mutate(
      {
        articleId: selectedArticleId,
        imageId: imageToDelete,
      },
      {
        onSuccess: () => {
          setExistingImages((prev) =>
            prev.filter((image) => image.id !== imageToDelete.id),
          );

          setDeleteImageOpen(false);
          setImageToDelete(null);
        },
      },
    );
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  if (!updateOpen) {
    return null;
  }

  if (isLoading) {
    return (
      <Dialog open={updateOpen} onClose={handleClose} maxWidth="md" fullWidth>
        <Box
          sx={{
            minHeight: 400,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress />
        </Box>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={updateOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "16px",
          overflow: "hidden",
        },
      }}
      fullScreen={isMobile}
    >
      <DialogTitle
        sx={{
          backgroundColor: "#f3f4f6",
          px: 3,
          py: 2.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#111827",
              }}
            >
              Modifier l'article
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6b7280",
                mt: 0.5,
              }}
            >
              Modifier les informations de l'article
            </Typography>
          </Box>

          <IconButton onClick={handleClose} disabled={isPending}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      {/* Content  */}
      <DialogContent
        sx={{
          px: 3,
          pt: 3,
          pb: 2,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            mb: 2,
            color: "#111827",
          }}
        >
          Informations de l'article
        </Typography>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <TextField
            label="Référence"
            value={form.reference}
            onChange={(e) => setFieldValue("reference", e.target.value)}
            error={!!errors.reference}
            helperText={errors.reference}
            fullWidth
          />
          <TextField
            label="Libellé"
            value={form.libelle}
            onChange={(e) => setFieldValue("libelle", e.target.value)}
            error={!!errors.libelle}
            helperText={errors.libelle}
            fullWidth
          />
          <TextField
            label="Prix"
            type="number"
            value={form.prix}
            onChange={(e) => setFieldValue("prix", Number(e.target.value))}
            error={!!errors.prix}
            helperText={errors.prix}
            fullWidth
          />
          <TextField
            label="Stock"
            type="number"
            value={form.stock}
            onChange={(e) => setFieldValue("stock", Number(e.target.value))}
            error={!!errors.stock}
            helperText={errors.stock}
            slotProps={{
              htmlInput: {
                min: 0,
                step: 1,
              },
            }}
            fullWidth
          />

          <TextField
            label="Stock d'alerte"
            type="number"
            value={form.stockAlerte}
            onChange={(e) =>
              setFieldValue("stockAlerte", Number(e.target.value))
            }
            error={!!errors.stockAlerte}
            helperText={errors.stockAlerte}
            slotProps={{
              htmlInput: {
                min: 0,
                step: 1,
              },
            }}
            fullWidth
          />

          <Autocomplete
            options={STATUS}
            value={STATUS.find((status) => status === form.status) || null}
            onChange={(event, newValue) => {
              setFieldValue("status", newValue ?? "");
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Statut"
                error={!!errors.status}
                helperText={errors.status}
              />
            )}
            fullWidth
          />

          <CategorieAutoComplete
            categories={categories}
            value={form.categorieId}
            onChange={(value) => setFieldValue("categorieId", value)}
            error={!!errors.categorieId}
            helperText={errors.categorieId}
          />

          <VolumeAutoComplete
            volumes={volumes}
            value={form.volumeId}
            onChange={(value) => setFieldValue("volumeId", value)}
            error={!!errors.volumeId}
            helperText={errors.volumeId}
          />

          <PackagingAutoComplete
            packagings={packagings}
            value={form.packagingId}
            onChange={(value) => setFieldValue("packagingId", value)}
            error={!!errors.packagingId}
            helperText={errors.packagingId}
          />
        </div>

        <Divider sx={{ my: 3 }} />

        <Packs
          isMobile={isMobile}
          articleId={selectedArticleId}
          packs={article?.packs ?? []}
        />

        <Divider sx={{ my: 3 }} />

        <div className="flex flex-wrap gap-4">
          <ArticleImageUploader
            open={updateOpen}
            images={images}
            setImages={setImages}
            maxImages={7 - existingImages.length}
          />
        </div>
        <div className="flex flex-wrap gap-4">
          {existingImages.length > 0 && (
            <>
              <Typography
                variant="subtitle2"
                sx={{
                  mt: 3,
                  mb: 2,
                  fontWeight: 600,
                  color: "#374151",
                }}
              >
                Images actuelles
              </Typography>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {existingImages.map((image) => (
                  <div
                    key={image.id}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-fog"
                  >
                    <img
                      src={image.secureUrl}
                      alt={article?.libelle}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />

                    <button
                      // type="button"
                      onClick={() => {
                        setDeleteImageOpen(true);
                        setImageToDelete(image?.id);
                      }}
                      className="cursor-pointer absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-third opacity-0 shadow-sm transition group-hover:opacity-100 hover:bg-second hover:text-white"
                    >
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <DeleteDialog
          open={deleteImageOpen}
          onClose={() => {
            setDeleteImageOpen(false);
            setImageToDelete(null);
          }}
          onConfirm={() => {
            handleDelete(imageToDelete);
            setDeleteImageOpen(false);
            setImageToDelete(null);
          }}
          title="Delete article"
          message={`Are you sure you want to delete this image?`}
          loading={isPending}
        />
      </DialogContent>

      <DialogActions>
        <Button
          onClick={handleClose}
          disabled={isPending}
          sx={{
            color: "#6b7280",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 2.5,
          }}
        >
          Fermer
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isPending}
          color="primary"
          variant="contained"
        >
          {isPending ? "Enregistrement..." : "Enregistrer"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UpdateArticleDialog;
