import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createReview } from "../api/api.review";

const AddReview = () => {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    companyName: "",
    ctc: "",
    inHandSalary: "",
    bondDuration: "None",
    jobRole: "",
    roleClarityRating: 3,
    workCultureRating: 3,
    interviewExperience: "",
    pros: "",
    cons: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);

    try {
      const payload = {
        ...form,
        ctc: Number(form.ctc),
        inHandSalary: Number(form.inHandSalary),
        roleClarityRating: Number(form.roleClarityRating),
        workCultureRating: Number(form.workCultureRating),
      };

      if (!payload.pros?.trim()) delete payload.pros;
      if (!payload.cons?.trim()) delete payload.cons;

      const res = await createReview(payload);

      if (res.success) {
        toast.success(res.message);
        navigate("/my-reviews");
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (err.request && !err.response
          ? "Cannot reach server. Make sure the backend is running."
          : "Failed to submit review");

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="relative mb-6 overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Anonymous Review
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Add company review
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Share real salary, role, bond, and work culture details to help
              other students.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[34px] border border-white/10 bg-[#0D1B2A] p-5 sm:p-8"
        >
          <div className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Company name
              </label>

              <input
                type="text"
                name="companyName"
                required
                placeholder="e.g. TCS, Amazon, Infosys"
                value={form.companyName}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  CTC (LPA)
                </label>

                <input
                  type="number"
                  name="ctc"
                  required
                  min="0"
                  step="0.1"
                  value={form.ctc}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  In-hand salary / month
                </label>

                <input
                  type="number"
                  name="inHandSalary"
                  required
                  min="0"
                  value={form.inHandSalary}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Bond duration
                </label>

                <input
                  type="text"
                  name="bondDuration"
                  value={form.bondDuration}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Job role
                </label>

                <input
                  type="text"
                  name="jobRole"
                  required
                  placeholder="Software Developer"
                  value={form.jobRole}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Role clarity: {form.roleClarityRating}/5
                </label>

                <input
                  type="range"
                  name="roleClarityRating"
                  min="1"
                  max="5"
                  value={form.roleClarityRating}
                  onChange={handleChange}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Work culture: {form.workCultureRating}/5
                </label>

                <input
                  type="range"
                  name="workCultureRating"
                  min="1"
                  max="5"
                  value={form.workCultureRating}
                  onChange={handleChange}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Interview experience
              </label>

              <textarea
                name="interviewExperience"
                required
                rows={4}
                placeholder="Share your interview process..."
                value={form.interviewExperience}
                onChange={handleChange}
                className="w-full resize-none rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Pros
                </label>

                <textarea
                  name="pros"
                  rows={3}
                  placeholder="Good things..."
                  value={form.pros}
                  onChange={handleChange}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Cons
                </label>

                <textarea
                  name="cons"
                  rows={3}
                  placeholder="Things to improve..."
                  value={form.cons}
                  onChange={handleChange}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddReview;