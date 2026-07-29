import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getMyReviews } from "../api/api.review";
import Loader from "../components/Loader";

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await getMyReviews();
        if (res.success) setReviews(res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load reviews");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-6 overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                My Submissions
              </p>

              <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                Review History
              </h1>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Track your submitted reviews and approval status.
              </p>
            </div>

            <Link
              to="/add-review"
              className="rounded-2xl bg-cyan-400 px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-cyan-300"
            >
              Add Review
            </Link>
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-[30px] border border-dashed border-white/10 bg-[#0D1B2A] p-10 text-center">
            <h2 className="text-2xl font-bold">No reviews submitted</h2>
            <p className="mt-2 text-sm text-slate-500">
              Once you submit a review, it will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <article
                key={review._id}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0D1B2A] transition hover:-translate-y-1 hover:border-cyan-400/60"
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
                  <div className="min-w-0">
                    <h2 className="truncate text-2xl font-bold text-white">
                      {review.companyId?.name || "Company"}
                    </h2>

                    <p className="mt-2 truncate text-sm text-slate-400">
                      {review.jobRole}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      review.status === "approved"
                        ? "bg-cyan-400 text-black"
                        : review.status === "rejected"
                        ? "bg-red-500/20 text-red-300"
                        : "bg-orange-500/20 text-orange-300"
                    }`}
                  >
                    {review.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 p-6">
                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">CTC</p>
                    <p className="mt-1 font-bold text-cyan-300">
                      ₹{review.ctc} LPA
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Status</p>
                    <p className="mt-1 font-bold capitalize text-white">
                      {review.status}
                    </p>
                  </div>
                </div>

                {review.rejectionReason && (
                  <div className="mx-6 mb-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                    <p className="text-sm font-semibold text-red-300">
                      Rejection reason
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {review.rejectionReason}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReviews;