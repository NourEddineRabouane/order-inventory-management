import { Outlet } from "react-router";
import Sidebar from "./SideBar";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-fog">
      <Sidebar />

      <main className="flex-1 max-md:pt-2 max-sm:p-2 px-10 py-10  overflow-y-auto max-md:mt-15">
        <Outlet />
      </main>
    </div>
  );
}
