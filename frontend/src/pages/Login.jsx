import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../api/api.auth";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await loginUser(form);

      if (res.success) {
        login(res.data);
        toast.success(res.message);

        if (res.data.user.accountType === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (err) {
      toast.error("Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0D1B2A] shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
          
          {/* Left Side */}
          <div className="relative hidden overflow-hidden bg-[#07111F] p-8 lg:block xl:p-10">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-cyan-400/10 blur-2xl" />

            <div className="relative z-10 flex h-full flex-col justify-between gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  PRC
                </p>

                <h1 className="mt-6 text-4xl font-black leading-tight text-white xl:text-5xl">
                  Welcome back to placement insights.
                </h1>

                <p className="mt-5 text-sm leading-7 text-slate-400">
                  Login to explore verified company reviews, track your
                  verification, and share real placement experiences.
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">
                    Verified reviews
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Real insights from placed students.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">
                    Admin + Student login
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Same login page for both accounts.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="px-5 py-8 sm:px-8 sm:py-10 lg:p-10">
            <div className="mb-7 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 sm:text-sm">
                Login
              </p>

              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                Welcome back
              </h2>

              <p className="mt-3 text-sm text-slate-400">
                Students and admins use the same login.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email
                </label>

                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 sm:text-base"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 sm:text-base"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              New student?{" "}
              <Link
                to="/register"
                className="font-semibold text-cyan-300 hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;