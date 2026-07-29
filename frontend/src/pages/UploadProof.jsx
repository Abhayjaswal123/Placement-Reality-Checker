import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { uploadPlacementProof } from "../api/api.verification";
import { useAuth } from "../context/AuthContext";

const UploadProof = () => {
  const [companyName, setCompanyName] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select a proof document");
      return;
    }

    const formData = new FormData();
    formData.append("companyName", companyName);
    formData.append("proofDocument", file);

    setLoading(true);

    try {
      const res = await uploadPlacementProof(formData);

      if (res.success) {
        toast.success(res.message);
        setUser((prev) => ({ ...prev, verificationStatus: "pending" }));
        navigate("/verification-status");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#07111F] px-4 py-6 sm:py-8">
      <div className="w-full max-w-xl overflow-hidden rounded-[26px] border border-white/10 bg-[#0D1B2A] shadow-2xl sm:rounded-[34px]">
        <div className="relative border-b border-white/10 p-5 sm:p-8">
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 sm:text-sm">
              Placement Verification
            </p>

            <h1 className="mt-3 text-3xl font-black text-white sm:mt-4 sm:text-4xl">
              Upload Proof
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Upload your offer letter or placement proof for admin
              verification.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-8">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Company Name
            </label>

            <input
              type="text"
              required
              placeholder="Example: TCS"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 sm:text-base"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Proof Document
            </label>

            <input
              type="file"
              required
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full cursor-pointer rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-sm text-slate-400 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:font-semibold file:text-black hover:file:bg-cyan-300"
            />

            <p className="mt-2 text-xs text-slate-500">
              Accepted formats: PDF, JPG, PNG
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-12 w-full rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
          >
            {loading ? "Uploading..." : "Submit Proof"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadProof;