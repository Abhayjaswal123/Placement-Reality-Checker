import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const statusLabels = {
  not_submitted: {
    text: "Not submitted",
    color: "bg-white/10 text-white border-white/10",
  },
  pending: {
    text: "Pending",
    color: "bg-orange-500/20 text-orange-300 border-orange-500/20",
  },
  approved: {
    text: "Verified",
    color: "bg-cyan-400 text-black border-cyan-400",
  },
  rejected: {
    text: "Rejected",
    color: "bg-red-500/20 text-red-300 border-red-500/20",
  },
};

const Dashboard = () => {
  const { user } = useAuth();

  const status =
    statusLabels[user?.verificationStatus] || statusLabels.not_submitted;

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          
          {/* HERO */}
          <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative z-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Student Dashboard
              </p>

              <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
                Welcome back,
                <br />
                {user?.name}
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                Track verification progress, explore company reviews,
                and contribute authentic placement experiences.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/companies"
                  className="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300"
                >
                  Explore Companies
                </Link>

                {user?.isPlacedVerified && (
                  <Link
                    to="/add-review"
                    className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                  >
                    Add Review
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* STATUS */}
          <div className="rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7">
            <p className="text-sm font-medium text-slate-400">
              Verification Status
            </p>

            <div
              className={`mt-4 inline-flex rounded-full border px-4 py-2 text-sm font-semibold ${status.color}`}
            >
              {status.text}
            </div>

            <div className="mt-8 rounded-3xl bg-[#07111F] p-5">
              <h2 className="text-2xl font-bold">Placement Proof</h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Upload your placement proof to unlock review submission access.
              </p>

              {(user?.verificationStatus === "not_submitted" ||
                user?.verificationStatus === "rejected") && (
                <Link
                  to="/upload-proof"
                  className="mt-6 block rounded-2xl bg-cyan-400 px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-cyan-300"
                >
                  {user?.verificationStatus === "rejected"
                    ? "Re-upload Proof"
                    : "Upload Proof"}
                </Link>
              )}

              {user?.verificationStatus === "pending" && (
                <Link
                  to="/verification-status"
                  className="mt-6 block rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-center text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                >
                  View Status
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* CARDS */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black text-black">
              1
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              Verify Placement
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Upload your offer letter or placement proof for verification.
            </p>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black text-black">
              2
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              Share Experience
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Help juniors with honest reviews about interviews and salary.
            </p>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black text-black">
              3
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              Explore Companies
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Discover real placement insights from verified students.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;