import { Route, Routes } from "react-router";
import useRoutes from "./useRoutes";

export default function GuestRoutes() {
  const { guest_routes } = useRoutes();
  return (
    <Routes>
      {guest_routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.elem} />
      ))}
    </Routes>
  );
}
