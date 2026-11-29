import { useState } from "react";
import {
  Car,
  User,
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("USER");

  const [form, setForm] = useState({
    email: "",
    password: "",
    adminId: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (newRole) => {
    setRole(newRole);

    setForm({
      email: "",
      password: "",
      adminId: "",
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please enter your email and password.");
      return;
    }

    if (role === "ADMIN" && !form.adminId) {
      alert("Please enter your Admin ID.");
      return;
    }

    setLoading(true);

    try {
      const requestData =
        role === "ADMIN"
          ? {
              adminId: form.adminId,
              email: form.email,
              password: form.password,
              role: "ADMIN",
            }
          : {
              email: form.email,
              password: form.password,
              role: "USER",
            };

      // Direct connection to Auth Service
      const response = await api.post(
        "http://localhost:8081/api/auth/login",
        requestData
      );

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: response.data.userId,
          name: response.data.name,
          email: response.data.email,
          role: response.data.role,
        })
      );

      if (response.data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Invalid login credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#e9e6de] flex items-center justify-center px-5 py-8">
      <div className="w-full max-w-5xl min-h-[665px] bg-white rounded-[28px] overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* ================= LEFT PANEL ================= */}

        <section className="bg-black text-white p-12 lg:p-12 flex flex-col justify-between">

          <div>

            {/* LOGO */}
            <div className="flex items-center gap-3">

              <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center text-black">
                <Car size={23} />
              </div>

              <span className="text-2xl font-semibold tracking-tight">
                ParkGrid
              </span>

            </div>

            {/* BRAND MESSAGE */}
            <div className="mt-20">

              <p className="text-xs tracking-[0.3em] text-neutral-500 uppercase">
                Smart Parking Platform
              </p>

              <h1 className="text-5xl lg:text-[50px] leading-[1.12] font-medium tracking-tight mt-8">
                Parking,
                <br />
                without the
                <br />
                guesswork.
              </h1>

            </div>

          </div>

          {/* QUOTE */}
          <div>
            <p className="text-sm text-neutral-500">
              Parking made easy.
            </p>
          </div>

        </section>

        {/* ================= RIGHT PANEL ================= */}

        <section className="bg-white p-10 lg:p-12 flex flex-col justify-center">

          <div className="max-w-md w-full mx-auto">

            {/* HEADER */}

            <p className="text-xs font-medium text-neutral-500 uppercase">
              Access ParkGrid
            </p>

            <h2 className="text-3xl font-medium tracking-tight mt-2">
              Select your role
            </h2>

            <p className="text-sm text-neutral-500 mt-2">
              Choose how you want to access the platform.
            </p>

            {/* ROLE CARDS */}

            <div className="grid grid-cols-2 gap-3 mt-8">

              {/* USER */}

              <button
                type="button"
                onClick={() => handleRoleChange("USER")}
                className={`text-left rounded-xl border p-4 transition ${
                  role === "USER"
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-neutral-200 hover:border-black"
                }`}
              >

                <User size={21} />

                <p className="font-medium mt-4">
                  User
                </p>

                <p
                  className={`text-xs mt-1 ${
                    role === "USER"
                      ? "text-neutral-400"
                      : "text-neutral-500"
                  }`}
                >
                  Find & reserve parking
                </p>

              </button>

              {/* ADMIN */}

              <button
                type="button"
                onClick={() => handleRoleChange("ADMIN")}
                className={`text-left rounded-xl border p-4 transition ${
                  role === "ADMIN"
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-neutral-200 hover:border-black"
                }`}
              >

                <ShieldCheck size={21} />

                <p className="font-medium mt-4">
                  Admin
                </p>

                <p
                  className={`text-xs mt-1 ${
                    role === "ADMIN"
                      ? "text-neutral-400"
                      : "text-neutral-500"
                  }`}
                >
                  Manage parking operations
                </p>

              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleLogin}
              className="mt-8 space-y-5"
            >

              {/* ADMIN ID */}

              {role === "ADMIN" && (
                <div>

                  <label className="text-sm font-medium">
                    Admin ID
                  </label>

                  <div className="border border-neutral-200 rounded-xl px-4 py-3 mt-2 flex items-center gap-3">

                    <ShieldCheck
                      size={18}
                      className="text-neutral-400"
                    />

                    <input
                      type="text"
                      name="adminId"
                      value={form.adminId}
                      onChange={handleChange}
                      placeholder="PG-ADMIN-001"
                      className="outline-none w-full text-sm"
                    />

                  </div>

                </div>
              )}

              {/* EMAIL */}

              <div>

                <label className="text-sm font-medium">
                  Email address
                </label>

                <div className="border border-neutral-200 rounded-xl px-4 py-3 mt-2 flex items-center gap-3">

                  <Mail
                    size={18}
                    className="text-neutral-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="outline-none w-full text-sm"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label className="text-sm font-medium">
                  Password
                </label>

                <div className="border border-neutral-200 rounded-xl px-4 py-3 mt-2 flex items-center gap-3">

                  <Lock
                    size={18}
                    className="text-neutral-400"
                  />

                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    className="outline-none w-full text-sm"
                  />

                </div>

              </div>

              {/* CONTINUE */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white rounded-xl py-3.5 flex items-center justify-center gap-2 text-sm font-medium hover:bg-neutral-800 transition disabled:opacity-50"
              >

                {loading
                  ? "Signing in..."
                  : `Continue as ${
                      role === "ADMIN" ? "Admin" : "User"
                    }`}

                {!loading && <ArrowRight size={17} />}

              </button>

            </form>

            {/* FOOTER */}

            {role === "USER" && (
              <div className="text-center mt-7">

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="text-sm text-neutral-500 hover:text-black transition"
                >
                  Don't have an account?{" "}
                  <span className="font-medium text-black">
                    Create one
                  </span>
                </button>

              </div>
            )}

            <p className="text-center text-xs text-neutral-400 mt-8">
              Access is secured by ParkGrid authentication.
            </p>

          </div>

        </section>

      </div>
    </main>
  );
}

export default Login;