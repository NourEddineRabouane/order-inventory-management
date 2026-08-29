import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import {
  useCreatePack,
  useUpdatePack,
  useDeletePack,
} from "../../hooks/useCrudPack";

const EMPTY_PACK = {
  quantity: "",
  prix: "",
  status: "ACTIF",
};

const STATUS_OPTIONS = ["ACTIF", "INACTIF"];

const Packs = ({ articleId, packs = [], isMobile }) => {
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState(EMPTY_PACK);

  const [isAdding, setIsAdding] = useState(false);
  const [newPack, setNewPack] = useState(EMPTY_PACK);

  const { mutate: createPack, isPending: isCreating } = useCreatePack({
    articleId,
  });
  const { mutate: updatePack } = useUpdatePack({ articleId });
  const { mutate: deletePack } = useDeletePack({ articleId });

  const startEditing = (pack) => {
    setEditingId(pack.id);
    setEditValues({
      quantity: String(pack.quantity ?? ""),
      prix: String(pack.prix ?? ""),
      status: pack.status ?? "ACTIF",
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValues(EMPTY_PACK);
  };

  const saveEditing = (pack) => {
    const quantity = Number(editValues.quantity);
    const prix = Number(editValues.prix);
    const status = editValues.status;

    if (!editValues.quantity || Number.isNaN(quantity) || quantity <= 0) {
      cancelEditing();
      return;
    }
    if (!editValues.prix || Number.isNaN(prix) || prix <= 0) {
      cancelEditing();
      return;
    }

    const unchanged =
      quantity === pack.quantity &&
      prix === pack.prix &&
      status === pack.status;

    if (unchanged) {
      cancelEditing();
      return;
    }

    updatePack(
      {
        packId: pack.id,
        pack: { quantity, prix, status },
      },
      { onSettled: cancelEditing },
    );
  };

  const handleAddPack = () => {
    const quantity = Number(newPack.quantity);
    const prix = Number(newPack.prix);

    if (!quantity || quantity <= 0 || !prix || prix <= 0) {
      return;
    }

    createPack(
      { pack: { quantity, prix, status: newPack.status } },
      {
        onSuccess: () => {
          setNewPack(EMPTY_PACK);
          setIsAdding(false);
        },
      },
    );
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justify: "space-between",
          justifyContent: "space-between",
          mb: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Inventory2OutlinedIcon sx={{ color: "#bf1e2d", fontSize: 20 }} />
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 700, color: "#111827" }}
          >
            Packs de l'article
          </Typography>
        </Box>

        <Button
          size="small"
          startIcon={<AddRoundedIcon />}
          onClick={() => setIsAdding((v) => !v)}
          sx={{ textTransform: "none", fontWeight: 600 }}
        >
          Ajouter un pack
        </Button>
      </Box>

      <TableContainer
        sx={{ border: "1px solid #e5e7eb", borderRadius: "10px" }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f9fafb" }}>
              {isMobile ? (
                <>
                  <TableCell sx={{ fontWeight: 700 }}>
                    Détails du pack
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    Actions
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell sx={{ fontWeight: 700 }}>Quantité</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Prix</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Statut</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    Actions
                  </TableCell>
                </>
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {packs.map((pack) => {
              const isEditing = editingId === pack.id;

              if (isMobile) {
                return (
                  <TableRow key={pack.id} hover>
                    <TableCell sx={{ py: 1.5 }}>
                      {isEditing ? (
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <TextField
                              autoFocus
                              size="small"
                              type="number"
                              label="Qté"
                              value={editValues.quantity}
                              onChange={(e) =>
                                setEditValues((v) => ({
                                  ...v,
                                  quantity: e.target.value,
                                }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") saveEditing(pack);
                                if (e.key === "Escape") cancelEditing();
                              }}
                              slotProps={{ htmlInput: { min: 1, step: 1 } }}
                              fullWidth
                            />
                            <TextField
                              size="small"
                              type="number"
                              label="Prix"
                              value={editValues.prix}
                              onChange={(e) =>
                                setEditValues((v) => ({
                                  ...v,
                                  prix: e.target.value,
                                }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") saveEditing(pack);
                                if (e.key === "Escape") cancelEditing();
                              }}
                              slotProps={{ htmlInput: { min: 0, step: 1 } }}
                              fullWidth
                            />
                          </Box>
                          <TextField
                            select
                            size="small"
                            label="Statut"
                            value={editValues.status}
                            onChange={(e) =>
                              setEditValues((v) => ({
                                ...v,
                                status: e.target.value,
                              }))
                            }
                            fullWidth
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <MenuItem key={opt} value={opt}>
                                {opt}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Box>
                      ) : (
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.5,
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, color: "#111827" }}
                          >
                            {pack.quantity} unité{pack.quantity > 1 ? "s" : ""}{" "}
                            — {pack.prix} DH
                          </Typography>
                          <Box>
                            <Chip
                              label={pack.status}
                              size="small"
                              color={
                                pack.status === "ACTIF" ? "success" : "default"
                              }
                              variant="outlined"
                            />
                          </Box>
                        </Box>
                      )}
                    </TableCell>

                    <TableCell
                      align="right"
                      sx={{
                        verticalAlign: isEditing ? "top" : "middle",
                        pt: isEditing ? 2 : 1.5,
                      }}
                    >
                      {isEditing ? (
                        <>
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => saveEditing(pack)}
                          >
                            <CheckRoundedIcon fontSize="small" />
                          </IconButton>
                          <IconButton size="small" onClick={cancelEditing}>
                            <CloseRoundedIcon fontSize="small" />
                          </IconButton>
                        </>
                      ) : (
                        <>
                          <IconButton
                            size="small"
                            onClick={() => startEditing(pack)}
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => deletePack(pack.id)}
                          >
                            <DeleteOutlineRoundedIcon fontSize="small" />
                          </IconButton>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                );
              }

              return (
                <TableRow key={pack.id} hover>
                  <TableCell sx={{ minWidth: 100 }}>
                    {isEditing ? (
                      <TextField
                        autoFocus
                        size="small"
                        type="number"
                        value={editValues.quantity}
                        onChange={(e) =>
                          setEditValues((v) => ({
                            ...v,
                            quantity: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEditing(pack);
                          if (e.key === "Escape") cancelEditing();
                        }}
                        slotProps={{ htmlInput: { min: 1, step: 1 } }}
                        sx={{ width: 90 }}
                      />
                    ) : (
                      `${pack.quantity} unité${pack.quantity > 1 ? "s" : ""}`
                    )}
                  </TableCell>

                  <TableCell sx={{ minWidth: 100 }}>
                    {isEditing ? (
                      <TextField
                        size="small"
                        type="number"
                        value={editValues.prix}
                        onChange={(e) =>
                          setEditValues((v) => ({
                            ...v,
                            prix: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEditing(pack);
                          if (e.key === "Escape") cancelEditing();
                        }}
                        slotProps={{ htmlInput: { min: 0, step: 1 } }}
                        sx={{ width: 90 }}
                      />
                    ) : (
                      `${pack.prix} DH`
                    )}
                  </TableCell>

                  <TableCell sx={{ minWidth: 130 }}>
                    {isEditing ? (
                      <TextField
                        select
                        size="small"
                        value={editValues.status}
                        onChange={(e) =>
                          setEditValues((v) => ({
                            ...v,
                            status: e.target.value,
                          }))
                        }
                        sx={{ width: 120 }}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </TextField>
                    ) : (
                      <Chip
                        label={pack.status}
                        size="small"
                        color={pack.status === "ACTIF" ? "success" : "default"}
                        variant="outlined"
                      />
                    )}
                  </TableCell>

                  <TableCell align="right">
                    {isEditing ? (
                      <>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => saveEditing(pack)}
                        >
                          <CheckRoundedIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={cancelEditing}>
                          <CloseRoundedIcon fontSize="small" />
                        </IconButton>
                      </>
                    ) : (
                      <>
                        <IconButton
                          size="small"
                          onClick={() => startEditing(pack)}
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => deletePack(pack.id)}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}

            {isAdding &&
              (isMobile ? (
                <TableRow>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <TextField
                          autoFocus
                          size="small"
                          type="number"
                          placeholder="Qté"
                          value={newPack.quantity}
                          onChange={(e) =>
                            setNewPack((p) => ({
                              ...p,
                              quantity: e.target.value,
                            }))
                          }
                          fullWidth
                        />
                        <TextField
                          size="small"
                          type="number"
                          placeholder="Prix"
                          value={newPack.prix}
                          onChange={(e) =>
                            setNewPack((p) => ({ ...p, prix: e.target.value }))
                          }
                          fullWidth
                        />
                      </Box>
                      <TextField
                        select
                        size="small"
                        value={newPack.status}
                        onChange={(e) =>
                          setNewPack((p) => ({ ...p, status: e.target.value }))
                        }
                        fullWidth
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Box>
                  </TableCell>
                  <TableCell align="right" sx={{ verticalAlign: "top", pt: 2 }}>
                    <IconButton
                      size="small"
                      color="primary"
                      disabled={isCreating}
                      onClick={handleAddPack}
                    >
                      <CheckRoundedIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => {
                        setIsAdding(false);
                        setNewPack(EMPTY_PACK);
                      }}
                    >
                      <CloseRoundedIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ) : (
                <TableRow>
                  <TableCell>
                    <TextField
                      autoFocus
                      size="small"
                      type="number"
                      placeholder="Qté"
                      value={newPack.quantity}
                      onChange={(e) =>
                        setNewPack((p) => ({
                          ...p,
                          quantity: e.target.value,
                        }))
                      }
                      sx={{ width: 90 }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      type="number"
                      placeholder="Prix"
                      value={newPack.prix}
                      onChange={(e) =>
                        setNewPack((p) => ({ ...p, prix: e.target.value }))
                      }
                      sx={{ width: 90 }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      select
                      size="small"
                      value={newPack.status}
                      onChange={(e) =>
                        setNewPack((p) => ({ ...p, status: e.target.value }))
                      }
                      sx={{ width: 120 }}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <MenuItem key={opt} value={opt}>
                          {opt}
                        </MenuItem>
                      ))}
                    </TextField>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      disabled={isCreating}
                      onClick={handleAddPack}
                    >
                      <CheckRoundedIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => {
                        setIsAdding(false);
                        setNewPack(EMPTY_PACK);
                      }}
                    >
                      <CloseRoundedIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

            {packs.length === 0 && !isAdding && (
              <TableRow>
                <TableCell
                  colSpan={isMobile ? 2 : 4}
                  align="center"
                  sx={{ color: "#9ca3af", py: 3 }}
                >
                  Aucun pack configuré
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Packs;
