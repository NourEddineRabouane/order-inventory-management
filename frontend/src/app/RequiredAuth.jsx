import { Navigate, useLocation } from "react-router";
import Spinner from "../features/client/components/Spinner";
import useAuthUser from "../features/auth/hooks/useAuthUser";

export default function RequireAuth({ children, allowed_roles }) {
  const { data: user, isLoading, isError } = useAuthUser();
  const location = useLocation();

  if (isLoading) return <Spinner />;

  // redirection vers login
  if (isError || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Vérification des rôles
  if (allowed_roles && !allowed_roles.includes(user.role)) {
    if (allowed_roles.includes("ADMIN")) {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/client" replace />;
  }

  return children;
}
