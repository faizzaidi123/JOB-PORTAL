import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { setSearchedQuery } from "@/redux/jobSlice";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "./ui/button";

function matchesSalary(salaryLpa, rangeLabel) {
  if (!rangeLabel) return true;
  const val = Number(salaryLpa) || 0;
  if (rangeLabel === "0 - 15 LPA") return val <= 15;
  if (rangeLabel === "15 - 30 LPA") return val > 15 && val <= 30;
  if (rangeLabel === "30+ LPA") return val > 30;
  return true;
}

const Jobs = () => {
  useGetAllJobs();
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const dispatch = useDispatch();

  const [filters, setFilters] = useState({
    location: "",
    role: "",
    salary: "",
  });
  const [localSearch, setLocalSearch] = useState(searchedQuery || "");

  useEffect(() => {
    setLocalSearch(searchedQuery || "");
  }, [searchedQuery]);

  const filterJobs = useMemo(() => {
    return (allJobs || []).filter((job) => {
      const q = localSearch.trim().toLowerCase();
      const matchesText =
        !q ||
        job.title?.toLowerCase().includes(q) ||
        job.description?.toLowerCase().includes(q) ||
        job.location?.toLowerCase().includes(q) ||
        job.company?.name?.toLowerCase().includes(q) ||
        job.requirements?.some((r) => r.toLowerCase().includes(q));

      const matchesLocation =
        !filters.location ||
        job.location?.toLowerCase().includes(filters.location.toLowerCase());

      const matchesRole =
        !filters.role ||
        job.title?.toLowerCase().includes(filters.role.toLowerCase()) ||
        job.description?.toLowerCase().includes(filters.role.toLowerCase()) ||
        job.requirements?.some((r) => r.toLowerCase().includes(filters.role.toLowerCase()));

      const matchesPay = matchesSalary(job.salary, filters.salary);
      return matchesText && matchesLocation && matchesRole && matchesPay;
    });
  }, [allJobs, localSearch, filters]);

  const clearAll = () => {
    setFilters({ location: "", role: "", salary: "" });
    setLocalSearch("");
    dispatch(setSearchedQuery(""));
  };

  const hasActiveFilters = Boolean(
    localSearch || filters.location || filters.role || filters.salary
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Explore Open Positions</h1>
            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-800">{filterJobs.length}</span>{" "}
              matching opportunities
            </p>
          </div>

          <div className="flex items-center gap-2 sm:w-96">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-violet-400 focus-within:bg-white">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search title, skill, company..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {localSearch && (
                <button
                  type="button"
                  onClick={() => setLocalSearch("")}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="w-full shrink-0 lg:w-72">
            <FilterCard filters={filters} setFilters={setFilters} onClear={clearAll} />
          </aside>

          <section className="flex-1">
            {filterJobs.length <= 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 mb-3">
                  <SlidersHorizontal className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No matching jobs found</h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  Try removing one of your filters or searching with a broader keyword.
                </p>
                {hasActiveFilters && (
                  <Button
                    onClick={clearAll}
                    variant="outline"
                    className="mt-5 rounded-xl border-violet-200 text-violet-700 hover:bg-violet-50"
                  >
                    Reset All Filters
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filterJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    key={job._id}
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Jobs;
