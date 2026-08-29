// AdminRoutes.jsx
import { Route, Routes } from "react-router";
import AdminLayout from "../features/admin/components/AdminLayout";
import RequireAuth from "../app/RequiredAuth";
import useRoutes from "./useRoutes";

export default function AdminRoutes() {
  const { admin_routes } = useRoutes();

  return (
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
    </Routes>
  );
}
