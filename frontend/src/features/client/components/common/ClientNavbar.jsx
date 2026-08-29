import { useState, useEffect } from "react";
import {
  AppBar,
  Badge,
  Box,
  Button,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  useMediaQuery,
  useTheme,
  Avatar,
  Tooltip,
} from "@mui/material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";

import { Link, useLocation, useNavigate } from "react-router";

import CartDrawer from "../cart/CartDrawer";
import { useCartStore } from "../../store/cart.store";
import { useCreateCommande } from "../../hooks/useCommandes";

import UserProfileModal from "../UserProfileModal";
import { useClient } from "../../hooks/useClient";
import { LogOut } from "lucide-react";
import useLogout from "../../../auth/hooks/useLogOut";
import NotificationBell from "../../../NotificationBell";

export default function ClientNavbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [cartOpen, setCartOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  // Profile
  const [profileOpen, setProfileOpen] = useState(false);
  const handleOpenProfile = () => setProfileOpen(true);
  const handleCloseProfile = () => setProfileOpen(false);

  const { data: profile } = useClient();

  // Passer la commande
  const [form, setForm] = useState([]);
  const { mutate: createCommande, isPending } = useCreateCommande();

  useEffect(() => {
    if (items.length) {
      setForm(
        items.map((item) => ({ packId: item.packId, quantite: item.quantity })),
      );
    }
  }, [items]);

  const handleSubmitCommande = () => {
    createCommande(form);
    clearCart();
    setCartOpen(false);
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { mutate: logout } = useLogout();

  // Récupérer les initiales pour l'Avatar
  const getInitials = () => {
    if (!profile) return "U";
    const p = profile.prenom ? profile.prenom[0].toUpperCase() : "";
    const n = profile.nom ? profile.nom[0].toUpperCase() : "";
    return `${p}${n}` || "U";
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "#fff",
          color: "var(--color-third)",
          borderBottom: "1px solid var(--color-line)",
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 56, sm: 72 },
            maxWidth: 1400,
            width: "100%",
            mx: "auto",
            px: { xs: 2, md: 4 },
          }}
        >
          {/* Logo */}
          <Typography
            component={Link}
            to="/client/"
            sx={{
              textDecoration: "none",
              fontSize: { xs: 20, sm: 24 },
              fontWeight: 900,
              color: "var(--color-second)",
              letterSpacing: "-.04em",
            }}
          >
            SBGS
          </Typography>

          {/* Navigation Desktop / Tablette */}
          {!isMobile && (
            <Stack direction="row" spacing={1} sx={{ ml: { sm: 3, md: 6 } }}>
              <Button
                component={Link}
                to="/client/catalogue"
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  color: location.pathname.includes("catalogue")
                    ? "var(--color-second)"
                    : "var(--color-third)",
                }}
              >
                Catalogue
              </Button>

              <Button
                component={Link}
                to="/client/commandes"
                startIcon={<ReceiptLongOutlinedIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  color: location.pathname.includes("commandes")
                    ? "var(--color-second)"
                    : "var(--color-third)",
                }}
              >
                Mes commandes
              </Button>
            </Stack>
          )}

          <Box sx={{ flex: 1 }} />

          {/* Zone d'actions Droite */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            {/* Notification Bell */}
            <Tooltip title="Notifications">
              <NotificationBell />
            </Tooltip>

            {/* Bouton Panier */}
            <IconButton onClick={() => setCartOpen(true)} color="inherit">
              <Badge
                badgeContent={itemCount}
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: "var(--color-second)",
                    color: "#fff",
                    fontWeight: 700,
                  },
                }}
              >
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>

            {/* Avatar Profil de l'utilisateur */}
            <Tooltip title="Mon profil">
              <Avatar
                onClick={handleOpenProfile}
                sx={{
                  bgcolor: "var(--color-second)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 14,
                  width: 38,
                  height: 38,
                  cursor: "pointer",
                  transition: "transform 0.2s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                {getInitials()}
              </Avatar>
            </Tooltip>

            {/* Log out button*/}
            {!isMobile && (
              <Tooltip title="Déconnexion">
                <IconButton
                  onClick={() => logout()}
                  sx={{
                    color: "var(--color-third)",
                    "&:hover": {
                      color: "var(--color-second)",
                    },
                  }}
                >
                  <LogOut />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Navigation Inférieure fixe uniquement sur Mobile */}
      {isMobile && (
        <Paper
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: theme.zIndex.appBar,
            borderTop: "1px solid var(--color-line)",
          }}
          elevation={3}
        >
          <BottomNavigation
            showLabels
            value={
              location.pathname.includes("commandes")
                ? "/client/commandes"
                : "/client/catalogue"
            }
            onChange={(_, newValue) => {
              navigate(newValue);
            }}
            sx={{
              "& .Mui-selected": {
                color: "var(--color-second)",
              },
            }}
          >
            <BottomNavigationAction
              label="Catalogue"
              value="/client/catalogue"
              icon={<StorefrontOutlinedIcon />}
            />
            <BottomNavigationAction
              label="Commandes"
              value="/client/commandes"
              icon={<ReceiptLongOutlinedIcon />}
            />
            <BottomNavigationAction
              label="Déconnexion"
              onClick={() => logout()}
              icon={<LogOut />}
            />
          </BottomNavigation>
        </Paper>
      )}

      {/* Espacement de sécurité mobile */}
      {isMobile && <Box sx={{ pb: 7 }} />}

      {/* Modale Profil */}
      <UserProfileModal
        currentUser={profile}
        isOpen={profileOpen}
        onClose={handleCloseProfile}
      />

      {/* Drawer Panier */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          handleSubmitCommande();
          setCartOpen(false);
        }}
        isPending={isPending}
      />
    </>
  );
}
