import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getMyVerificationStatus } from "../api/api.verification";
import Loader from "../components/Loader";

const MyVerificationStatus = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await getMyVerificationStatus();
        if (res.success) setData(res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load status");
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, []);

  if (loading) return <Loader />;

  const status = data?.verificationStatus || "not_submitted";

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Verification
              </p>

              <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                Status Overview
              </h1>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Track your placement proof verification progress.
              </p>
            </div>

            <span className="w-fit rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-bold capitalize text-black">
              {status.replace("_", " ")}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black text-black">
              ✓
            </div>

            <h2 className="mt-8 text-2xl font-black">
              Placement Verified
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              {data?.isPlacedVerified
                ? "Your account is verified. You can now submit company reviews."
                : "Your account is not verified yet. Please wait for admin approval."}
            </p>

            <div className="mt-6 rounded-2xl bg-[#07111F] p-4">
              <p className="text-xs text-slate-500">Result</p>
              <p className="mt-1 font-semibold text-white">
                {data?.isPlacedVerified ? "Yes" : "No"}
              </p>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-[#0D1B2A] p-6">
            <h2 className="text-2xl font-black">Request Details</h2>

            {data?.latestVerification ? (
              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Company</p>
                    <p className="mt-1 font-semibold text-white">
                      {data.latestVerification.companyName}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#07111F] p-4">
                    <p className="text-xs text-slate-500">Request Status</p>
                    <p className="mt-1 font-semibold capitalize text-cyan-300">
                      {data.latestVerification.status}
                    </p>
                  </div>
                </div>

                {data.latestVerification.rejectionReason && (
                  <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                    <p className="text-sm font-semibold text-red-300">
                      Rejection Reason
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {data.latestVerification.rejectionReason}
                    </p>
                  </div>
                )}

                <a
                  href={
                    data.latestVerification.proofUrl ||
                    data.latestVerification.proofDocumentUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-center text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                >
                  View Uploaded Proof
                </a>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-400">
                No verification request found.
              </p>
            )}
          </div>
        </div>

        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default MyVerificationStatus;