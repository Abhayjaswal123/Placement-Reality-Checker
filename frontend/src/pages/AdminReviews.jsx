import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getAllReviewsAdmin,
  approveReview,
  rejectReview,
  deleteReview,
} from "../api/api.review";
import Loader from "../components/Loader";

const AdminReviews = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await getAllReviewsAdmin();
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
      const res = await approveReview(id);
      if (res.success) {
        toast.success(res.message);
        fetchList();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await rejectReview(id);
      if (res.success) {
        toast.success(res.message);
        fetchList();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review permanently?")) return;

    try {
      const res = await deleteReview(id);
      if (res.success) {
        toast.success(res.message);
        fetchList();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  if (loading) return <Loader />;

  const pending = list.filter((r) => r.status === "pending");

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-6 overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Admin Reviews
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Review Moderation
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Approve, reject, or delete pending student reviews.
            </p>
          </div>
        </div>

        {pending.length === 0 ? (
          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-10 text-center">
            <p className="text-slate-400">No pending reviews.</p>
          </div>
        ) : (
          <div className="grid gap-5">
            {pending.map((review) => (
              <article
                key={review._id}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0D1B2A] transition hover:border-cyan-400/60"
              >
                <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h2 className="truncate text-2xl font-black text-white">
                      {review.companyId?.name || "Company"}
                    </h2>

                    <p className="mt-2 break-words text-sm text-slate-500">
                      By: {review.user?.name || "Unknown"}{" "}
                      {review.user?.email && `(${review.user.email})`}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
                    Pending
                  </span>
                </div>

                <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Role</p>
                    <p className="mt-1 font-semibold text-white">
                      {review.jobRole}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">CTC</p>
                    <p className="mt-1 font-semibold text-cyan-300">
                      {review.ctc} LPA
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Role clarity</p>
                    <p className="mt-1 font-semibold text-white">
                      {review.roleClarityRating || "-"} / 5
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Work culture</p>
                    <p className="mt-1 font-semibold text-white">
                      {review.workCultureRating || "-"} / 5
                    </p>
                  </div>
                </div>

                {review.pros && (
                  <div className="mx-5 rounded-2xl border border-green-500/20 bg-green-500/10 p-4">
                    <p className="text-sm font-semibold text-green-400">
                      Pros
                    </p>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-300">
                      {review.pros}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-3">
                  <button
                    onClick={() => handleApprove(review._id)}
                    className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleReject(review._id)}
                    className="rounded-2xl bg-orange-500/20 px-4 py-3 text-sm font-semibold text-orange-300 transition hover:bg-orange-500 hover:text-black"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => handleDelete(review._id)}
                    className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReviews;