import AdminHome from "../features/admin/pages/AdminHome";
import Articles from "../features/admin/pages/Articles";
import Clients from "../features/admin/pages/Clients";
import Commands from "../features/admin/pages/Commands";
import Other from "../features/admin/pages/Other";
import Login from "../features/auth/pages/Login";
import Catalogue from "../features/client/pages/Catalogue";
import ClientHome from "../features/client/pages/ClientHome";
import Commandes from "../features/client/pages/Commandes";

export default function useRoutes() {
  const admin_routes = [
    { path: "dashboard", elem: <AdminHome /> },
    { path: "articles", elem: <Articles /> },
    { path: "clients", elem: <Clients /> },
    { path: "commandes", elem: <Commands /> },
    { path: "outils", elem: <Other /> },
  ];

  const client_routes = [
    {
      path: "",
      elem: <ClientHome />,
    },

    {
      path: "catalogue",
      elem: <Catalogue />,
    },
    {
      path: "commandes",
      elem: <Commandes />,
    },
  ];

  const guest_routes = [
    {
      path: "login",
      elem: <Login />,
    },
  ];

  return { admin_routes, client_routes, guest_routes };
}
