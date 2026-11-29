import { Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  ClipboardList,
  BarChart3,
  LogOut,
} from "lucide-react";

function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f7f5f0]">

      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-black text-white flex-col p-6">

        <div>
          <h1 className="text-2xl font-semibold">
            ParkGrid
          </h1>

          <p className="text-xs text-neutral-500 mt-1">
            ADMIN CONSOLE
          </p>
        </div>

        <nav className="mt-10 space-y-2">

          <button
            onClick={() => navigate("/admin")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-neutral-900 text-sm"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            onClick={() => navigate("/admin/parking")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-neutral-900 text-sm"
          >
            <Car size={18} />
            Parking
          </button>

          <button
            onClick={() => navigate("/admin/bookings")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-neutral-900 text-sm"
          >
            <ClipboardList size={18} />
            Bookings
          </button>

          <button
            onClick={() => navigate("/admin/analytics")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-neutral-900 text-sm"
          >
            <BarChart3 size={18} />
            Analytics
          </button>

        </nav>

        <button
          onClick={logout}
          className="mt-auto flex items-center gap-3 px-4 py-3 text-sm text-neutral-400 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <div className="lg:ml-64">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;