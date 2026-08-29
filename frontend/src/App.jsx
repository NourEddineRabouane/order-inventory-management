import { Toaster } from "react-hot-toast";
import MyRoutes from "./routes/MyRoutes";
import useAuthUser from "./features/auth/hooks/useAuthUser";
import { useNotificationSocket } from "./hooks/useNotificationSocket";

function App() {
  const user = useAuthUser();
  const isAuthenticated = user !== null;
  useNotificationSocket(isAuthenticated);
  return (
    <>
      <Toaster position="bottom-right" toastOptions={{ duration: 5000 }} />
      <MyRoutes />
    </>
  );
}

export default App;
