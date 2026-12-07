import React, { useState } from "react";
import { Button } from "./ui/button";
import { Building2, CheckCircle2, Search, Sparkles, Users } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const QUICK_TAGS = [
  "Frontend Developer",
  "FullStack Developer",
  "Backend Developer",
  "Data Science",
  "DevOps",
  "Remote",
];

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (customQuery) => {
    const target = typeof customQuery === "string" ? customQuery : query;
    dispatch(setSearchedQuery(target.trim()));
    navigate("/browse");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchJobHandler();
  };

  return (
    <section className="hero-mesh relative overflow-hidden border-b border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-violet-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            <span>India&apos;s Curated Tech &amp; Product Career Platform</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.1]">
            Search, Apply &amp; Land Your{" "}
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-rose-500 bg-clip-text text-transparent">
              Dream Tech Role
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover verified engineering, product, and design openings at top startups and global
            tech leaders. Transparent salaries, instant applications, and real-time status tracking.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-2xl items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100 transition-all"
          >
            <div className="flex flex-1 items-center gap-3 pl-3">
              <Search className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, skill, or city (e.g. React, Bangalore, Remote)..."
                className="w-full bg-transparent py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
            </div>
            <Button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-5 text-sm font-semibold text-white shadow-md shadow-violet-600/25 hover:from-violet-700 hover:to-indigo-700"
            >
              Search Jobs
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-slate-500">Trending:</span>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => searchJobHandler(tag)}
                className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-4 backdrop-blur-sm sm:mx-auto sm:max-w-xl">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                16+ Roles
              </div>
              <span className="text-xs text-slate-500">Verified Openings</span>
            </div>
            <div className="flex flex-col items-center border-x border-slate-200/80 px-2">
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">
                <Building2 className="h-4 w-4 text-violet-600" />
                8+ Leaders
              </div>
              <span className="text-xs text-slate-500">Top Hiring Teams</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">
                <Users className="h-4 w-4 text-indigo-600" />
                1-Click
              </div>
              <span className="text-xs text-slate-500">Instant Apply</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
