import { useEffect, useState } from "react";
import {
  User,
  Mail,
  ShieldCheck,
  LogOut,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      navigate("/");
      return;
    }

    setUser(JSON.parse(storedUser));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-6 lg:px-10 py-10">

      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-sm text-neutral-500 hover:text-black mb-8"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </button>

        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          ACCOUNT
        </p>

        <h1 className="text-4xl font-semibold tracking-tight mt-2">
          Profile
        </h1>

        <p className="text-neutral-500 mt-2">
          Manage your ParkGrid account information.
        </p>

        <div className="bg-white border border-neutral-200 rounded-3xl p-8 mt-10">

          <div className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-neutral-100">

            <div className="w-20 h-20 rounded-2xl bg-black text-white flex items-center justify-center text-3xl font-semibold">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                {user.name || "ParkGrid User"}
              </h2>

              <p className="text-sm text-neutral-500 mt-1">
                {user.role}
              </p>
            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-5 mt-8">

            <div className="border border-neutral-200 rounded-2xl p-5">

              <div className="flex items-center gap-3 text-neutral-500">
                <User size={18} />
                <span className="text-xs uppercase tracking-wider">
                  Name
                </span>
              </div>

              <p className="font-medium mt-3">
                {user.name || "Not available"}
              </p>

            </div>

            <div className="border border-neutral-200 rounded-2xl p-5">

              <div className="flex items-center gap-3 text-neutral-500">
                <Mail size={18} />
                <span className="text-xs uppercase tracking-wider">
                  Email
                </span>
              </div>

              <p className="font-medium mt-3">
                {user.email}
              </p>

            </div>

            <div className="border border-neutral-200 rounded-2xl p-5">

              <div className="flex items-center gap-3 text-neutral-500">
                <ShieldCheck size={18} />
                <span className="text-xs uppercase tracking-wider">
                  Account role
                </span>
              </div>

              <p className="font-medium mt-3">
                {user.role}
              </p>

            </div>

            <div className="border border-neutral-200 rounded-2xl p-5">

              <div className="flex items-center gap-3 text-neutral-500">
                <ShieldCheck size={18} />
                <span className="text-xs uppercase tracking-wider">
                  Account status
                </span>
              </div>

              <p className="font-medium mt-3">
                Active
              </p>

            </div>

          </div>

          <button
            onClick={logout}
            className="mt-8 w-full bg-black text-white py-3.5 rounded-xl flex items-center justify-center gap-2 font-medium hover:bg-neutral-800"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>
    </main>
  );
}

export default Profile;