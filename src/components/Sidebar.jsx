import {
  LayoutDashboard,
  CalendarDays,
  Receipt,
  User,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Bookings",
      path: "/bookings",
      icon: CalendarDays,
    },
    {
      label: "Billing",
      path: "/billing",
      icon: Receipt,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <aside className="hidden xl:flex fixed left-0 top-0 bottom-0 w-64 bg-black text-white flex-col p-6">

      <button
        onClick={() => navigate("/dashboard")}
        className="text-left"
      >
        <h1 className="text-2xl font-bold">
          ParkGrid
        </h1>

        <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-1">
          Smart Parking
        </p>
      </button>

      <nav className="mt-10 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = location.pathname === link.path;

          return (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                active
                  ? "bg-white text-black"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {link.label}
            </button>
          );
        })}
      </nav>

      <button
        onClick={logout}
        className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-neutral-400 hover:bg-neutral-900 hover:text-white"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;