import { Route, Routes } from "react-router";
import useRoutes from "./useRoutes";
import RequireAuth from "../app/RequiredAuth";
import ClientLayout from "../features/client/components/ClientLayout";

export default function ClientRoutes() {
  const { client_routes } = useRoutes();
  return (
    <Routes>
      <Route
        path="/client"
        element={
          <RequireAuth allowed_roles={["CLIENT"]}>
            {<ClientLayout />}
          </RequireAuth>
        }
      >
        {client_routes.map((route) => (
          <Route key={route.path} paht={route.path} element={route.elem} />
        ))}
      </Route>
    </Routes>
  );
}
