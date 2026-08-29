import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Drawer,
  Stack,
  Typography,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import { useNavigate } from "react-router";

import CartItem from "./CartItem";
import { useCartStore } from "../../store/cart.store";
import EmptyCart from "./EmptyCart";

export default function CartDrawer({ open, onClose, onCheckout, isPending }) {
  const items = useCartStore((state) => state.items);

  const total = useCartStore((state) => state.getTotal());

  const navigate = useNavigate();

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: {
            xs: "100%",
            sm: 480,
          },
        },
      }}
    >
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Stack
          className="justify-between items-center"
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ p: 2.5 }}
        >
          <Box>
            <Typography variant="h6" fontWeight={800}>
              Votre panier
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {items.length} article
              {items.length > 1 ? "s" : ""}
            </Typography>
          </Box>

          <Button
            onClick={onClose}
            sx={{
              minWidth: 0,
              color: "var(--color-third)",
            }}
          >
            <CloseRoundedIcon />
          </Button>
        </Stack>

        <Divider />

        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            px: 2.5,
          }}
        >
          {items.length === 0 ? (
            <EmptyCart
              onContinueShopping={() => {
                if (window.location !== "/client/catalogue") {
                  navigate("/client/catalogue");
                }

                onClose();
              }}
            />
          ) : (
            items.map((item) => (
              <CartItem key={`${item.articleId}-${item.packId}`} item={item} />
            ))
          )}
        </Box>

        {items.length > 0 && (
          <Box
            sx={{
              p: 2.5,
              borderTop: "1px solid",
              borderColor: "var(--color-line)",
            }}
          >
            <Stack
              className="flex w-full items-center gap-3"
              direction="row"
              justifyContent="space-between"
              sx={{ mb: 2 }}
            >
              <Typography>Total</Typography>

              <Typography
                variant="h6"
                fontWeight={800}
                color="var(--color-second)"
              >
                {total.toFixed(2)} DH
              </Typography>
            </Stack>

            <Button
              fullWidth
              variant="contained"
              onClick={onCheckout}
              sx={{
                py: 1.5,
                borderRadius: 2.5,
                backgroundColor: "var(--color-second)",
                textTransform: "none",
                fontWeight: 700,

                "&:hover": {
                  backgroundColor: "var(--color-second-dark)",
                },
              }}
            >
              {isPending ? (
                <CircularProgress size={20} />
              ) : (
                "Passer la commande"
              )}
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
