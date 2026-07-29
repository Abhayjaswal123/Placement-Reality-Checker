import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getApprovedReviewsAdmin, deleteReview } from "../api/api.review";
import Loader from "../components/Loader";

const AdminCompanies = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [selectedReviewId, setSelectedReviewId] = useState(null);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await getApprovedReviewsAdmin();
      if (res.success) setReviews(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const openDeletePopup = (id) => {
    setSelectedReviewId(id);
    setShowDeletePopup(true);
  };

  const closeDeletePopup = () => {
    setSelectedReviewId(null);
    setShowDeletePopup(false);
  };

  const confirmDelete = async () => {
    try {
      const res = await deleteReview(selectedReviewId);

      if (res.success) {
        toast.success(res.message);
        closeDeletePopup();
        fetchReviews();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      {showDeletePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#0D1B2A] p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-white">
              Delete Review?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to delete this review? This action cannot be
              undone.
            </p>

            <div className="mt-6 flex gap-3 sm:justify-end">
              <button
                type="button"
                onClick={closeDeletePopup}
                className="flex-1 rounded-2xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 sm:flex-none"
              >
                No
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 rounded-2xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600 sm:flex-none"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl">
        <div className="relative mb-6 overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Admin Companies
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Approved Reviews
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Manage reviews that are already visible to students.
            </p>
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-10 text-center">
            <p className="text-slate-400">No approved reviews yet.</p>
          </div>
        ) : (
          <div className="grid gap-5">
            {reviews.map((review) => (
              <article
                key={review._id}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0D1B2A] transition hover:border-cyan-400/60"
              >
                <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h2 className="truncate text-2xl font-black text-white">
                      {review.companyId?.name || "Company"}
                    </h2>

                    <p className="mt-2 break-words text-sm text-slate-500">
                      Submitted by {review.user?.name || "Unknown"}{" "}
                      {review.user?.email && `(${review.user.email})`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDeletePopup(review._id)}
                    className="w-full rounded-2xl bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white sm:w-auto"
                  >
                    Delete
                  </button>
                </div>

                <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-6">
                  <div className="rounded-2xl bg-[#07111F] p-4 lg:col-span-2">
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
                    <p className="text-xs text-slate-500">In-hand</p>
                    <p className="mt-1 font-semibold text-cyan-300">
                      ₹{review.inHandSalary}/mo
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Clarity</p>
                    <p className="mt-1 font-semibold text-white">
                      {review.roleClarityRating}/5
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Culture</p>
                    <p className="mt-1 font-semibold text-white">
                      {review.workCultureRating}/5
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 px-5 pb-5 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-2xl border border-white/10 bg-[#07111F] p-4">
                    <p className="text-sm font-semibold text-cyan-300">
                      Interview Experience
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {review.interviewExperience}
                    </p>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-2xl bg-[#07111F] p-4">
                      <p className="text-xs text-slate-500">Bond</p>
                      <p className="mt-1 font-semibold text-white">
                        {review.bondDuration}
                      </p>
                    </div>

                    {review.pros && (
                      <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-4">
                        <p className="text-sm font-semibold text-green-400">
                          Pros
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-300">
                          {review.pros}
                        </p>
                      </div>
                    )}

                    {review.cons && (
                      <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                        <p className="text-sm font-semibold text-red-400">
                          Cons
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-300">
                          {review.cons}
                        </p>
                      </div>
                    )}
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

export default AdminCompanies;