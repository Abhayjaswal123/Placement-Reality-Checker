import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();

    toast.success("Logged out");

    setOpen(false);
    setProfileOpen(false);

    navigate("/login");
  };

  useEffect(() => {
    const closeDropdown = () => {
      setProfileOpen(false);
    };

    window.addEventListener("click", closeDropdown);

    return () => {
      window.removeEventListener("click", closeDropdown);
    };
  }, []);

  const isAdmin = user?.accountType === "admin";

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#07111F]/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3">
        
        <div className="flex items-center justify-between gap-3">
          
          {/* LOGO */}
          <Link
            to={isAdmin ? "/admin" : "/dashboard"}
            className="text-2xl font-black tracking-tight text-white"
          >
            PR<span className="text-cyan-300">C</span>
          </Link>

          {/* MOBILE MENU BTN */}
          {user && (
            <button
              onClick={() => setOpen(!open)}
              className="rounded-xl border border-white/10 bg-[#0D1B2A] px-3 py-2 text-cyan-300 md:hidden"
            >
              {open ? "✕" : "☰"}
            </button>
          )}

          {/* DESKTOP NAV */}
          {user && (
            <div className="hidden items-center gap-5 text-sm md:flex">
              
              {!isAdmin && (
                <>
                  <NavLink
                    to="/dashboard"
                    end
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    Dashboard
                  </NavLink>

                  <NavLink
                    to="/companies"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    Companies
                  </NavLink>

                  <NavLink
                    to="/my-reviews"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    My Reviews
                  </NavLink>
                </>
              )}

              {isAdmin && (
                <>
                  <NavLink
                    to="/admin"
                    end
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    Admin Home
                  </NavLink>

                  <NavLink
                    to="/admin/companies"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    Companies
                  </NavLink>

                  <NavLink
                    to="/admin/verifications"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    Verifications
                  </NavLink>

                  <NavLink
                    to="/admin/reviews"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-cyan-300"
                      }`
                    }
                  >
                    Reviews
                  </NavLink>
                </>
              )}

              {/* PROFILE */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setProfileOpen(!profileOpen);
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400 text-sm font-black uppercase text-black shadow-lg shadow-cyan-400/20 transition hover:scale-105"
                >
                  {(user?.email || user?.name || "U")[0]}
                </button>

                {profileOpen && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-14 z-50 min-w-[240px] overflow-hidden rounded-3xl border border-white/10 bg-[#0D1B2A] shadow-2xl"
                  >
                    <div className="border-b border-white/10 p-5">
                      <div className="flex items-center gap-3">
                        
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-lg font-black uppercase text-black">
                          {(user?.email || user?.name || "U")[0]}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {user?.name}
                          </p>

                          <p className="truncate text-xs text-slate-500">
                            {user?.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-2">
                      <button
                        onClick={handleLogout}
                        className="w-full rounded-2xl bg-red-500/10 px-4 py-3 text-left text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* MOBILE NAV */}
        {user && open && (
          <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-[#0D1B2A] p-4 md:hidden">
            
            <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-sm font-black uppercase text-black">
                {(user?.email || user?.name || "U")[0]}
              </div>

              <div className="min-w-0">
                <p className="truncate font-semibold text-white">
                  {user?.name}
                </p>

                <p className="truncate text-xs text-slate-500">
                  {user?.email}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              
              {!isAdmin && (
                <>
                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/dashboard"
                    end
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    Dashboard
                  </NavLink>

                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/companies"
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    Companies
                  </NavLink>

                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/my-reviews"
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    My Reviews
                  </NavLink>
                </>
              )}

              {isAdmin && (
                <>
                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/admin"
                    end
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    Admin Home
                  </NavLink>

                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/admin/companies"
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    Companies
                  </NavLink>

                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/admin/verifications"
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    Verifications
                  </NavLink>

                  <NavLink
                    onClick={() => setOpen(false)}
                    to="/admin/reviews"
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-medium transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    Reviews
                  </NavLink>
                </>
              )}

              <button
                onClick={handleLogout}
                className="mt-3 w-full rounded-2xl bg-red-500/10 px-4 py-3 font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;