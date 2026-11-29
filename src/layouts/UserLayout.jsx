import { Car, LayoutDashboard, CalendarDays, UserRound } from "lucide-react";
import { Outlet, NavLink } from "react-router-dom";

function UserLayout() {
  const navClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition ${
      isActive
        ? "bg-white text-black"
        : "text-neutral-400 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#f5f3ef]">

      <nav className="bg-black text-white px-6 lg:px-10 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center">
            <Car size={22} />
          </div>

          <span className="text-xl font-semibold">
            ParkGrid
          </span>
        </div>

        <div className="flex items-center gap-2">

          <NavLink to="/dashboard" className={navClass}>
            <LayoutDashboard size={17} />
            Dashboard
          </NavLink>

          <NavLink to="/bookings" className={navClass}>
            <CalendarDays size={17} />
            My Bookings
          </NavLink>

          <button className="ml-3 w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center">
            <UserRound size={17} />
          </button>

        </div>

      </nav>

      <Outlet />

    </div>
  );
}

export default UserLayout;