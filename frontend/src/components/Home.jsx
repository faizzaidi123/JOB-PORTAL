import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import CategoryCarousel from "./CategoryCarousel";
import LatestJobs from "./LatestJobs";
import Footer from "./shared/Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { SEEDED_COMPANIES } from "@/data/mockData";
import { setSearchedQuery } from "@/redux/jobSlice";
import { ArrowRight, CheckCircle2, FileSearch, Send } from "lucide-react";
import { Button } from "./ui/button";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Profile",
    description: "Highlight your core tech stack, experience, and resume once in seconds.",
    icon: FileSearch,
  },
  {
    step: "02",
    title: "Filter & Discover Roles",
    description: "Narrow down openings by location, salary bracket, job type, and domain.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Apply in One Click",
    description: "Submit applications directly and track review status from your dashboard.",
    icon: Send,
  },
];

const Home = () => {
  useGetAllJobs();
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.role === "recruiter") {
      navigate("/admin/companies");
    }
  }, [user?.role, navigate]);

  const handleCompanyClick = (companyName) => {
    dispatch(setSearchedQuery(companyName));
    navigate("/browse");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CategoryCarousel />
        <LatestJobs />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                  Featured Employers
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Top Companies Hiring Now</h2>
              </div>
              <Link
                to="/jobs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700"
              >
                Explore all companies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {SEEDED_COMPANIES.map((company) => (
                <button
                  key={company._id}
                  type="button"
                  onClick={() => handleCompanyClick(company.name)}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:bg-white hover:shadow-md"
                >
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="h-11 w-11 shrink-0 rounded-xl shadow-sm"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-900">{company.name}</h3>
                    <p className="truncate text-xs text-slate-500">{company.location}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950 p-8 sm:p-12 text-white shadow-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                  Simple Process
                </span>
                <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                  From Discovery to Offer in 3 Steps
                </h2>
              </div>
              <Link to="/jobs">
                <Button className="rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-semibold">
                  Browse Open Roles
                </Button>
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-400">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
