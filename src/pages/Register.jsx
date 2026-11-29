import { useState } from "react";
import {
  Car,
  Mail,
  Lock,
  User,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      await api.post(
        "http://localhost:8081/api/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          role: "USER",
        }
      );

      alert("Account created successfully.");
      navigate("/");
    } catch (error) {
      console.error("Registration failed:", error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Unable to create account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#e9e6de] flex items-center justify-center px-5 py-8">

      <div className="w-full max-w-5xl min-h-[650px] bg-white rounded-[28px] overflow-hidden shadow-2xl grid lg:grid-cols-2">

        <section className="bg-black text-white p-12 flex flex-col justify-between">

          <div>

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center text-black">
                <Car size={23} />
              </div>

              <span className="text-2xl font-semibold">
                ParkGrid
              </span>

            </div>

            <div className="mt-20">

              <p className="text-xs tracking-[0.3em] text-neutral-500 uppercase">
                Smart Parking Platform
              </p>

              <h1 className="text-5xl leading-tight font-medium mt-8">
                Parking,
                <br />
                made
                <br />
                easy.
              </h1>

            </div>

          </div>

          <p className="text-sm text-neutral-500">
            Find. Reserve. Park.
          </p>

        </section>

        <section className="bg-white p-10 lg:p-12 flex items-center">

          <div className="max-w-md w-full mx-auto">

            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-sm text-neutral-500 hover:text-black mb-8"
            >
              <ArrowLeft size={17} />
              Back to login
            </button>

            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              CREATE ACCOUNT
            </p>

            <h2 className="text-3xl font-medium mt-2">
              Join ParkGrid
            </h2>

            <p className="text-sm text-neutral-500 mt-2">
              Create your account and start parking smarter.
            </p>

            <form
              onSubmit={handleRegister}
              className="space-y-5 mt-8"
            >

              <div>

                <label className="text-sm font-medium">
                  Full name
                </label>

                <div className="border border-neutral-200 rounded-xl px-4 py-3 mt-2 flex items-center gap-3">

                  <User
                    size={18}
                    className="text-neutral-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="outline-none w-full text-sm"
                  />

                </div>

              </div>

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
                    placeholder="Create a password"
                    className="outline-none w-full text-sm"
                  />

                </div>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white rounded-xl py-3.5 flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
              >
                {loading
                  ? "Creating account..."
                  : "Create account"}

                {!loading && <ArrowRight size={17} />}
              </button>

            </form>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Register;