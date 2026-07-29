import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getAllVerificationRequests,
  approveVerification,
  rejectVerification,
} from "../api/api.verification";
import Loader from "../components/Loader";

const AdminVerifications = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await getAllVerificationRequests();
      if (res.success) setList(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleApprove = async (id) => {
    try {
      const res = await approveVerification(id);
      if (res.success) {
        toast.success(res.message);
        fetchList();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt("Rejection reason (optional):") || "";

    try {
      const res = await rejectVerification(id, { rejectionReason: reason });
      if (res.success) {
        toast.success(res.message);
        fetchList();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  if (loading) return <Loader />;

  const pending = list.filter((v) => v.status === "pending");

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-6 overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Admin Verification
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Verification Requests
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Review uploaded placement proofs and approve genuine placed
              students.
            </p>
          </div>
        </div>

        {pending.length === 0 ? (
          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-10 text-center">
            <p className="text-slate-400">No pending requests.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {pending.map((item) => (
              <article
                key={item._id}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0D1B2A] transition hover:border-cyan-400/60"
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5">
                  <div className="min-w-0">
                    <h2 className="truncate text-2xl font-black text-white">
                      {item.user?.name || "Student"}
                    </h2>

                    <p className="mt-2 break-words text-sm text-slate-500">
                      {item.user?.email}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
                    Pending
                  </span>
                </div>

                <div className="p-5">
                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Placed Company</p>

                    <p className="mt-1 text-lg font-semibold text-white">
                      {item.companyName}
                    </p>
                  </div>

                  <a
                    href={item.proofUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex w-full justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                  >
                    View Proof
                  </a>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      onClick={() => handleApprove(item._id)}
                      className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(item._id)}
                      className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminVerifications;