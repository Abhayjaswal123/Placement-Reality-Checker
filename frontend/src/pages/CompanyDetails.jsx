import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getSingleCompany } from "../api/api.company";
import { getCompanyReviews } from "../api/api.review";
import Loader from "../components/Loader";

const CompanyDetails = () => {
  const { id } = useParams();

  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [companyRes, reviewsRes] = await Promise.all([
          getSingleCompany(id),
          getCompanyReviews(id),
        ]);

        if (companyRes.success) setCompany(companyRes.data);
        if (reviewsRes.success) setReviews(reviewsRes.data);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/companies"
          className="mb-6 inline-flex text-sm font-semibold text-cyan-300 hover:underline"
        >
          ← Back to companies
        </Link>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[32px] border border-white/10 bg-[#0D1B2A] p-6">
            {company?.logoUrl ? (
              <img
                src={company.logoUrl}
                alt={company.name}
                className="h-24 w-24 rounded-3xl border border-white/10 object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-cyan-400 text-4xl font-black text-black">
                {company?.name?.charAt(0)}
              </div>
            )}

            <h1 className="mt-6 text-4xl font-black">{company?.name}</h1>

            <div className="mt-5 space-y-3">
              {company?.industry && (
                <div className="rounded-2xl bg-[#07111F] p-4">
                  <p className="text-xs text-slate-500">Industry</p>
                  <p className="mt-1 font-semibold">{company.industry}</p>
                </div>
              )}

              {company?.location && (
                <div className="rounded-2xl bg-[#07111F] p-4">
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="mt-1 font-semibold">{company.location}</p>
                </div>
              )}

              <div className="rounded-2xl bg-[#07111F] p-4">
                <p className="text-xs text-slate-500">Reviews</p>
                <p className="mt-1 font-semibold text-cyan-300">
                  {reviews.length} approved
                </p>
              </div>
            </div>

            {company?.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block rounded-2xl bg-cyan-400 px-5 py-3 text-center text-sm font-semibold text-black hover:bg-cyan-300"
              >
                Visit Website
              </a>
            )}
          </div>

          <div className="rounded-[32px] border border-white/10 bg-[#0D1B2A] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              About Company
            </p>

            <h2 className="mt-4 text-3xl font-black">
              Placement insights
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              {company?.description ||
                "Read verified student reviews to understand salary, role clarity, bond details, interview experience, and work culture."}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#07111F] p-5">
                <p className="text-3xl font-black text-cyan-300">
                  {reviews.length}
                </p>
                <p className="mt-1 text-xs text-slate-500">Reviews</p>
              </div>

              <div className="rounded-2xl bg-[#07111F] p-5">
                <p className="text-3xl font-black text-cyan-300">100%</p>
                <p className="mt-1 text-xs text-slate-500">Anonymous</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 mb-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Reviews
          </p>

          <h2 className="mt-2 text-3xl font-black">Student feedback</h2>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-10 text-center text-slate-400">
            No approved reviews yet.
          </div>
        ) : (
          <div className="grid gap-5">
            {reviews.map((review) => (
              <article
                key={review._id}
                className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6"
              >
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-black">{review.jobRole}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Anonymous verified student
                    </p>
                  </div>

                  <div className="rounded-2xl bg-cyan-400 px-4 py-2 text-sm font-bold text-black">
                    ₹{review.ctc} LPA
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">In-hand</p>
                    <p className="mt-1 font-semibold text-cyan-300">
                      ₹{review.inHandSalary}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Bond</p>
                    <p className="mt-1 font-semibold">
                      {review.bondDuration}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Role clarity</p>
                    <p className="mt-1 font-semibold">
                      {review.roleClarityRating}/5
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Work culture</p>
                    <p className="mt-1 font-semibold">
                      {review.workCultureRating}/5
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Status</p>
                    <p className="mt-1 font-semibold text-cyan-300">
                      Approved
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl bg-[#07111F] p-5">
                  <p className="text-sm font-semibold text-cyan-300">
                    Interview Experience
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {review.interviewExperience}
                  </p>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {review.pros && (
                    <div className="rounded-2xl bg-green-500/10 p-5">
                      <p className="text-sm font-semibold text-green-400">
                        Pros
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {review.pros}
                      </p>
                    </div>
                  )}

                  {review.cons && (
                    <div className="rounded-2xl bg-red-500/10 p-5">
                      <p className="text-sm font-semibold text-red-400">
                        Cons
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {review.cons}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDetails;