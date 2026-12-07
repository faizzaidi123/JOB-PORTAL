import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { Search, X } from "lucide-react";
import { Button } from "./ui/button";

const Browse = () => {
  useGetAllJobs();
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const dispatch = useDispatch();
  const [input, setInput] = useState(searchedQuery || "");

  useEffect(() => {
    setInput(searchedQuery || "");
  }, [searchedQuery]);

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  const submitSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchedQuery(input.trim()));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {searchedQuery ? `Results for "${searchedQuery}"` : "Browse All Jobs"}
            </h1>
            <p className="text-sm text-slate-500">
              {allJobs?.length || 0} open positions available
            </p>
          </div>

          <form onSubmit={submitSearch} className="flex items-center gap-2 sm:w-96">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search jobs, skills, companies..."
                className="w-full bg-transparent text-sm focus:outline-none"
              />
              {(input || searchedQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setInput("");
                    dispatch(setSearchedQuery(""));
                  }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button type="submit" className="rounded-xl bg-violet-600 hover:bg-violet-700">
              Search
            </Button>
          </form>
        </div>

        {!allJobs || allJobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
            <h3 className="text-lg font-bold text-slate-900">No jobs matched your search</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search query or browsing all open roles.
            </p>
            <Button
              onClick={() => {
                setInput("");
                dispatch(setSearchedQuery(""));
              }}
              variant="outline"
              className="mt-4 rounded-xl"
            >
              Show All Jobs
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {allJobs.map((job) => (
              <Job key={job._id} job={job} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Browse;
