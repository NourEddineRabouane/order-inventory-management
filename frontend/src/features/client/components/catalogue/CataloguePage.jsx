import { useState } from "react";

import { Box, CircularProgress, Grid, Typography } from "@mui/material";

import ArticleCard from "./ArticleCard";
import ArticleDetailsDialog from "./ArticleDetailsDialog";

import { useCatalogueArticles } from "../../hooks/useArticles";

export default function CataloguePage() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const { data, isLoading, isError } = useCatalogueArticles({
    page: 0,
    size: 12,
    filters: {},
  });

  console.log(data);
  console.log(articles);

  if (isLoading) {
    return (
      <Box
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
    );
  }

  if (isError) {
    return (
      <Typography color="error">Impossible de charger le catalogue.</Typography>
    );
  }

  const articles = data?.articles ?? [];

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" fontWeight={800} color="var(--color-third)">
          Catalogue
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Découvrez nos produits et choisissez le conditionnement qui vous
          convient.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {articles?.map((article) => (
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

      <ArticleDetailsDialog
        article={selectedArticle}
        open={!!selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </>
  );
}
