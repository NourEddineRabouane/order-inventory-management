import { Autocomplete, Box, TextField } from "@mui/material";
import { useState, useCallback } from "react";
import { useCategories } from "../../hooks/useCrudCategorie";
import { useVolumes } from "../../hooks/useCrudVolumes";
import { usePackagings } from "../../hooks/useCrudPackaging";
import { debounce } from "lodash";
import { useMemo } from "react";
import { useEffect } from "react";

const statuses = ["DISPONIBLE", "INDISPONIBLE"];

export default function ArticleFilters({ filters, setFilters }) {
  const { data: categories = [] } = useCategories();
  const { data: volumes = [] } = useVolumes();
  const { data: packagings = [] } = usePackagings();

  const resetFilters = () => {
    setFilters({
      prix: "",
      stock: "",
      status: "",
      categorieId: null,
      packagingId: null,
      volumeId: null,
    });
  };

  return (
    <>
      <Box className="w-full rounded-2xl border border-line bg-main p-4 shadow-sm sm:p-5">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-third sm:text-lg">
              Filtrer les articles
            </h3>

            <p className="mt-1 text-xs text-ink-soft sm:text-sm">
              Affinez votre recherche selon vos besoins
            </p>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg px-3 py-2 text-xs font-medium text-ink-soft transition-colors hover:bg-fog hover:text-second sm:text-sm"
          >
            Réinitialiser
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {/* Prix */}
          <TextField
            label="Prix"
            type="number"
            value={filters.prix ?? ""}
            onChange={(e) => {
              setFilters((prev) => ({ ...prev, prix: e.target.value }));
            }}
            slotProps={{
              htmlInput: {
                min: 0,
                step: "0.01",
              },
            }}
            fullWidth
          />

          {/* Stock */}
          <TextField
            label="Stock"
            type="number"
            value={filters.stock ?? ""}
            onChange={(e) => {
              setFilters((prev) => ({ ...prev, stock: e.target.value }));
            }}
            slotProps={{
              htmlInput: {
                min: 0,
                step: 1,
              },
            }}
            fullWidth
          />

          {/* Status */}
          <Autocomplete
            options={statuses}
            getOptionLabel={(option) => option}
            value={filters.status || null}
            onChange={(event, newValue) => {
              setFilters((prev) => ({ ...prev, status: newValue ?? "" }));
            }}
            renderInput={(params) => (
              <TextField {...params} label="Statut" placeholder="Tous" />
            )}
            fullWidth
          />

          {/* Catégorie */}
          <CategorieAutoComplete
            categories={categories}
            value={filters.categorieId}
            onChange={(newValue) => {
              setFilters((prev) => ({ ...prev, categorieId: newValue }));
            }}
          />

          {/* Volume */}
          <VolumeAutoComplete
            volumes={volumes}
            value={filters.volumeId}
            onChange={(newValue) => {
              setFilters((prev) => ({ ...prev, volumeId: newValue }));
            }}
          />

          {/* Packaging */}
          <PackagingAutoComplete
            packagings={packagings}
            value={filters.packagingId}
            onChange={(newValue) => {
              setFilters((prev) => ({ ...prev, packagingId: newValue }));
            }}
          />
        </div>
      </Box>
    </>
  );
}

export function CategorieAutoComplete({
  categories,
  value,
  onChange,
  error,
  helperText,
}) {
  return (
    <Autocomplete
      name="categorie"
      options={categories}
      getOptionLabel={(option) => option.libelle}
      value={categories.find((category) => category.id === value) || null}
      onChange={(event, newValue) => {
        onChange(newValue?.id ?? null);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Catégorie"
          placeholder="Choisir une catégorie"
          error={error}
          helperText={helperText}
        />
      )}
    />
  );
}

export function VolumeAutoComplete({
  volumes,
  value,
  onChange,
  error,
  helperText,
}) {
  return (
    <Autocomplete
      name="volume"
      options={volumes}
      getOptionLabel={(option) => `${option.value} ${option.unitee}`}
      value={volumes.find((volume) => volume.id === value) || null}
      onChange={(event, newValue) => {
        onChange(newValue?.id ?? null);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Volume"
          placeholder="Choisir un volume"
          error={error}
          helperText={helperText}
        />
      )}
    />
  );
}

export function PackagingAutoComplete({
  packagings,
  value,
  onChange,
  error,
  helperText,
}) {
  return (
    <Autocomplete
      name="packaging"
      options={packagings}
      getOptionLabel={(option) => option.libelle}
      value={packagings.find((packaging) => packaging.id === value) || null}
      onChange={(event, newValue) => {
        onChange(newValue?.id ?? null);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Packaging"
          placeholder="Choisir un packaging"
          error={error}
          helperText={helperText}
        />
      )}
    />
  );
}
