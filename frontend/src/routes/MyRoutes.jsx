import { Route, Routes } from "react-router";
import RequireAuth from "../app/RequiredAuth";
import AdminLayout from "../features/admin/components/AdminLayout";
import useRoutes from "./useRoutes";
import ClientLayout from "../features/client/components/ClientLayout";
import NotFound from "../features/client/components/NotFound";

const MyRoutes = () => {
  const { admin_routes, client_routes, guest_routes } = useRoutes();
  return (
    <>
      <Routes>
        <Route
          path="/admin"
          element={
            <RequireAuth allowed_roles={["ADMIN"]}>
              <AdminLayout />
            </RequireAuth>
          }
        >
          {admin_routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.elem} />
          ))}
        </Route>
        <Route
          path="/client"
          element={
            <RequireAuth allowed_roles={["CLIENT"]}>
              {<ClientLayout />}
            </RequireAuth>
          }
        >
          {client_routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.elem} />
          ))}
        </Route>
        {guest_routes.map((route) => (
          <Route key={route.path} path={route.path} element={route.elem} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default MyRoutes;
