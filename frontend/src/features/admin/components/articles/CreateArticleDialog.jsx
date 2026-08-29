import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  TextField,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useArticleDialogStore } from "../../store/article.store";
import { useState } from "react";
import { useCategories } from "../../hooks/useCrudCategorie";
import { useVolumes } from "../../hooks/useCrudVolumes";
import { usePackagings } from "../../hooks/useCrudPackaging";
import { articleSchema } from "../../schema/article.schema";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import {
  CategorieAutoComplete,
  PackagingAutoComplete,
  VolumeAutoComplete,
} from "./ArticleFilters";
import { useCreateArticle } from "../../hooks/useCrudArticle";
import ArticleImageUploader from "./ArticleImageUploader";

import toast from "react-hot-toast";

const EMPTY_FORM = {
  reference: "",
  prix: 0,
  stock: 0,
  stockAlerte: 0,
  libelle: "",
  status: "",
  categorieId: null,
  packagingId: null,
  volumeId: null,
};

const STATUS = ["DISPONIBLE", "INDISPONIBLE"];

const CreateArticleDialog = () => {
  // Dialog state
  const open = useArticleDialogStore((s) => s.createOpen);
  const closeCreate = useArticleDialogStore((s) => s.closeCreate);

  // Form
  const [form, setForm] = useState(EMPTY_FORM);
  const [images, setImages] = useState([]);

  const [errors, setErrors] = useState({});

  // Get categories, volumes and packagings
  const { data: categories = [] } = useCategories();
  const { data: volumes = [] } = useVolumes();
  const { data: packagings = [] } = usePackagings();

  // On input changes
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

  // Create
  const createMutation = useCreateArticle({
    onSuccess: () => {
      toast.success("Article creer avec succes");
      setForm(EMPTY_FORM);
      setErrors({});
      closeCreate();
    },
  });

  // Validation
  const validate = () => {
    const result = articleSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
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
    if (!data) return;

    createMutation.mutate(
      { article: data, images: images },
      {
        onSuccess: () => {
          handleClose();
        },
      },
    );
  };

  // Close
  const handleClose = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    closeCreate();
  };

  const isPending = createMutation.isPending;

  //
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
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
      {/* HEADER */}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2.5,
          backgroundColor: "#f3f4f6",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#111827",
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            {"Nouveau article"}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#6b7280",
              mt: 0.5,
            }}
          >
            {"Ajouter un nouvel article"}
          </Typography>
        </Box>

        <IconButton
          onClick={handleClose}
          size="small"
          sx={{
            color: "#111827",
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>
      <DialogContent
        sx={{
          px: 3,
          pt: 3,
          pb: 2,
          backgroundColor: "white",
        }}
      >
        <div className="mb-4">
          <ArticleImageUploader
            images={images}
            setImages={setImages}
            open={open}
            maxImages={7}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {/* Reference */}
          <TextField
            name="reference"
            label="Reference"
            value={form.reference}
            onChange={(e) => setFieldValue("reference", e.target.value)}
            error={!!errors.reference}
            helperText={errors.reference}
            fullWidth
          />
          
          {/* libelle */}
          <TextField
            name="libelle"
            label="Libelle"
            value={form.libelle}
            onChange={(e) => setFieldValue("libelle", e.target.value)}
            error={!!errors.libelle}
            helperText={errors.libelle}
            fullWidth
          />

          {/* Prix */}
          <TextField
            name="prix"
            label="Prix"
            type="number"
            value={parseFloat(form.prix)}
            onChange={(e) => setFieldValue("prix", parseFloat(e.target.value))}
            error={!!errors.prix}
            slotProps={{
              htmlInput: {
                min: 0,
                step: "0.01",
              },
            }}
            helperText={errors.prix}
            fullWidth
          />

          {/* Stock */}
          <TextField
            name="stock"
            label="Stock"
            type="number"
            value={parseInt(form.stock)}
            onChange={(e) => setFieldValue("stock", parseInt(e.target.value))}
            error={!!errors.stock}
            slotProps={{
              htmlInput: {
                min: 0,
                step: 1,
              },
            }}
            helperText={errors.stock}
            fullWidth
          />

          {/* Stock Alert */}
          <TextField
            name="stockAlerte"
            label="Stock Alert"
            type="number"
            value={parseInt(form.stockAlerte)}
            onChange={(e) =>
              setFieldValue("stockAlerte", parseInt(e.target.value))
            }
            error={!!errors.stockAlerte}
            slotProps={{
              htmlInput: {
                min: 0,
                step: 1,
              },
            }}
            helperText={errors.stockAlerte}
            fullWidth
          />

          {/* Status */}
          <Autocomplete
            options={STATUS}
            name="status"
            getOptionLabel={(option) => option}
            value={STATUS.find((status) => status === form.status) || null}
            onChange={(event, newValue) => {
              setFieldValue("status", newValue ?? "");
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Statut"
                placeholder="Tous"
                helperText={errors.status}
                error={!!errors.status}
              />
            )}

            fullWidth
          />

          {/* Catégorie */}
          <CategorieAutoComplete
            categories={categories}
            value={form.categorieId}
            onChange={(value) => setFieldValue("categorieId", value)}
            error={!!errors.categorieId}
            helperText={errors.categorieId}
          />

          {/* Volume */}
          <VolumeAutoComplete
            volumes={volumes}
            value={form.volumeId}
            onChange={(value) => setFieldValue("volumeId", value)}
            error={!!errors.volumeId}
            helperText={errors.volumeId}
          />

          {/* Packaging */}
          <PackagingAutoComplete
            packagings={packagings}
            value={form.packagingId}
            onChange={(value) => setFieldValue("packagingId", value)}
            error={!!errors.packagingId}
            helperText={errors.packagingId}
          />
        </div>
      </DialogContent>

      {/* ACTIONS */}

      <DialogActions
        sx={{
          px: 3,
          py: 2.5,
          gap: 1,
          backgroundColor: "white",
        }}
      >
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
          Annuler
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={isPending}
          variant="contained"
          startIcon={<AddRoundedIcon />}
          sx={{
            backgroundColor: "#ef4444",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "10px",
            px: 2.5,
            boxShadow: "none",

            "&:hover": {
              backgroundColor: "#dc2626",
              boxShadow: "none",
            },
          }}
        >
          {isPending ? "Enregistrement..." : "Ajouter"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateArticleDialog;
