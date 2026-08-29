import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Users,
  LayoutGrid,
  ShoppingCart,
  Menu,
  X,
  LogOutIcon,
} from "lucide-react";
import useLogout from "../../auth/hooks/useLogOut";
import { IconButton } from "@mui/material";

const NAV_ITEMS = [
  { to: "/admin/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/admin/clients", label: "Clients", icon: Users },
  { to: "/admin/articles", label: "Articles", icon: LayoutGrid },
  { to: "/admin/commandes", label: "Commandes", icon: ShoppingCart },
  { to: "/admin/outils", label: "Outils", icon: LayoutGrid },
];

import NotificationBell from "../../NotificationBell";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const toggle = () => setIsOpen((v) => !v);
  const close = () => setIsOpen(false);
  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + "/");
  const { mutate: logout } = useLogout();

  return (
    <>
      {/* ─── Barre fixe mobile : cloche + hamburger côte à côte ───
          La sidebar est repliée par défaut sur mobile (-translate-x-full),
          donc la cloche doit rester joignable depuis ICI, pas seulement
          dans le header de la sidebar (qui est hors-écran tant que
          isOpen === false). */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 ">
        <div className="rounded-md backdrop-blur-2xl shadow">
          <NotificationBell />
        </div>
        <button
          onClick={toggle}
          className="p-2 rounded-md bg-third text-main shadow lg:hidden"
          aria-label="Menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ─── Overlay sombre (mobile uniquement) ─── */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={close}
        />
      )}

      {/* ─── Sidebar ─── */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-40 h-screen w-64 bg-third
          flex flex-col px-5 py-8 shrink-0
          transition-transform duration-200 ease-out lg:sticky
          lg:stati lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-9 h-9 rounded-full bg-main flex items-center justify-center shrink-0">
            <div className="w-4 h-4 rounded-full bg-second" />
          </div>
          <span className="text-main font-bold text-lg uppercase tracking-wide flex-1 min-w-0 truncate">
            Boisson du Souss
          </span>

          {/* Cloche desktop uniquement — sur mobile elle est déjà dans la
              barre fixe ci-dessus ; la dupliquer ici la rendrait 2x visible
              en même temps que la sidebar mobile est ouverte. */}
          <div className="hidden lg:block">
            <NotificationBell />
          </div>

          <IconButton onClick={logout} size="small">
            <LogOutIcon size={19} className="shrink-0 text-main" />
          </IconButton>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                onClick={close}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-md text-[15px] font-medium
                  ${active ? "bg-second text-main" : "text-ink-soft hover:bg-white/5 hover:text-main"}
                `}
              >
                <Icon size={19} className="shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto px-2 text-sm text-ink-soft leading-relaxed">
          Société des Boissons
          <br />
          Gazeuses du Souss — Agadir
        </div>
      </aside>
    </>
  );
}
