import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[36px] border border-white/10 bg-[#0D1B2A] p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Admin Workspace
              </p>

              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
                Manage reviews, proofs and companies.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                Control student verification requests, review moderation, and
                company records from one place.
              </p>
            </div>

            <div className="rounded-[28px] bg-cyan-400 p-6 text-black lg:w-80">
              <p className="text-sm font-bold uppercase tracking-widest">
                Priority
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight">
                Keep the platform trusted.
              </h2>

              <Link
                to="/admin/verifications"
                className="mt-6 inline-block rounded-2xl bg-[#07111F] px-5 py-3 text-sm font-semibold text-cyan-300"
              >
                Check Requests →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <Link
            to="/admin/companies"
            className="group rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6 transition hover:-translate-y-1 hover:border-cyan-400/60"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-xl font-black text-black">
              C
            </div>

            <h2 className="mt-8 text-3xl font-black">Companies</h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Manage company profiles and placement details.
            </p>

            <p className="mt-8 text-sm font-semibold text-cyan-300">
              Open Companies →
            </p>
          </Link>

          <Link
            to="/admin/verifications"
            className="group rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6 transition hover:-translate-y-1 hover:border-cyan-400/60"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-xl font-black text-black">
              V
            </div>

            <h2 className="mt-8 text-3xl font-black">Verifications</h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Approve or reject uploaded placement proofs.
            </p>

            <p className="mt-8 text-sm font-semibold text-cyan-300">
              Open Requests →
            </p>
          </Link>

          <Link
            to="/admin/reviews"
            className="group rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6 transition hover:-translate-y-1 hover:border-cyan-400/60"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-xl font-black text-black">
              R
            </div>

            <h2 className="mt-8 text-3xl font-black">Reviews</h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Moderate student reviews before visibility.
            </p>

            <p className="mt-8 text-sm font-semibold text-cyan-300">
              Open Reviews →
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;