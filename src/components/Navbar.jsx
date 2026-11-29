import {
  LayoutDashboard,
  CalendarDays,
  Receipt,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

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

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        <button
          onClick={() => navigate("/dashboard")}
          className="text-left"
        >
          <div className="text-2xl font-bold tracking-tight">
            ParkGrid
          </div>

          <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            Smart Parking
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;

            return (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition ${
                  active
                    ? "bg-black text-white"
                    : "text-neutral-500 hover:bg-neutral-100 hover:text-black"
                }`}
              >
                <Icon size={16} />
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-semibold">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="text-left">
              <p className="text-sm font-medium">
                {user.name || "User"}
              </p>

              <p className="text-xs text-neutral-400">
                {user.role || "USER"}
              </p>
            </div>
          </button>

          <button
            onClick={logout}
            className="p-2.5 rounded-xl text-neutral-400 hover:bg-neutral-100 hover:text-black"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl hover:bg-neutral-100"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-6 py-4">
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <button
                  key={link.path}
                  onClick={() => {
                    navigate(link.path);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${
                    location.pathname === link.path
                      ? "bg-black text-white"
                      : "hover:bg-neutral-100"
                  }`}
                >
                  <Icon size={17} />
                  {link.label}
                </button>
              );
            })}

            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-600 hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;