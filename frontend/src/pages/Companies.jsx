import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getAllCompanies } from "../api/api.company";
import Loader from "../components/Loader";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCompanies = async (query = "") => {
    setLoading(true);

    try {
      const res = await getAllCompanies(query);
      if (res.success) setCompanies(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCompanies(search);
  };

  return (
    <div className="min-h-screen bg-[#07111F] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-6 overflow-hidden rounded-[34px] border border-white/10 bg-[#0D1B2A] p-7 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Company Reviews
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Explore Companies
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Browse approved company reviews shared by verified students.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="mb-6 flex flex-col gap-3 rounded-[28px] border border-white/10 bg-[#0D1B2A] p-4 sm:flex-row"
        >
          <input
            type="text"
            placeholder="Search by company name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-h-12 flex-1 rounded-2xl border border-white/10 bg-[#07111F] px-4 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
          />

          <button
            type="submit"
            className="rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            Search
          </button>
        </form>

        {loading ? (
          <Loader />
        ) : companies.length === 0 ? (
          <div className="rounded-[28px] border border-white/10 bg-[#0D1B2A] p-10 text-center">
            <p className="text-slate-400">
              No companies with approved reviews yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((company) => (
              <Link
                key={company._id}
                to={`/companies/${company._id}`}
                className="group overflow-hidden rounded-[30px] border border-white/10 bg-[#0D1B2A] transition hover:-translate-y-1 hover:border-cyan-400/60"
              >
                <div className="p-6">
                  <div className="mb-8 flex items-center justify-between">
                    {company.logoUrl ? (
                      <img
                        src={company.logoUrl}
                        alt={company.name}
                        className="h-16 w-16 rounded-2xl border border-white/10 object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black uppercase text-black">
                        {company.name?.charAt(0)}
                      </div>
                    )}

                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      {company.reviewCount} review
                      {company.reviewCount !== 1 ? "s" : ""}
                    </span>
                  </div>

                  <h2 className="truncate text-2xl font-bold text-white transition group-hover:text-cyan-300">
                    {company.name}
                  </h2>

                  {company.industry && (
                    <p className="mt-2 truncate text-sm text-slate-400">
                      {company.industry}
                    </p>
                  )}

                  {company.location && (
                    <p className="mt-1 truncate text-sm text-slate-500">
                      {company.location}
                    </p>
                  )}

                  <div className="mt-8 text-sm font-semibold text-cyan-300">
                    View details →
                  </div>
                </div>

                <div className="h-1 w-full bg-cyan-400/70 opacity-0 transition group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies;