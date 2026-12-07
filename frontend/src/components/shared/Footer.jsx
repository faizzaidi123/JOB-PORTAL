import React from "react";
import { BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Job<span className="text-violet-400">Portal</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Connecting ambitious engineers, designers, and product builders with fast-growing
              companies across India and remote teams worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/jobs" className="hover:text-white transition-colors">
                  Explore Jobs
                </Link>
              </li>
              <li>
                <Link to="/browse" className="hover:text-white transition-colors">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Candidate Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition-colors">
                  Recruiter Sign Up
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Popular Roles
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Frontend Developer</li>
              <li>FullStack MERN Developer</li>
              <li>Backend Engineer</li>
              <li>Data Science &amp; AI/ML</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
          <p>Built with React, Redux Toolkit &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
