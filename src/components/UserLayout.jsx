import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function UserLayout() {
  return (
    <div className="min-h-screen bg-[#f7f5f0]">

      <Sidebar />

      <div className="xl:ml-64">
        <Navbar />

        <main>
          <Outlet />
        </main>
      </div>

    </div>
  );
}

export default UserLayout;