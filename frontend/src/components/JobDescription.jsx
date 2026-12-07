import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Link, useNavigate, useParams } from "react-router-dom";
import { applicationApi, jobApi } from "@/services/api";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  IndianRupee,
  MapPin,
  Users,
} from "lucide-react";

const JobDescription = () => {
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  const [isApplied, setIsApplied] = useState(false);

  const params = useParams();
  const jobId = params.id;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await jobApi.getJobById(jobId);
        if (res.success) {
          dispatch(setSingleJob(res.job));
          const applied = (res.job.applications || []).some(
            (app) => (app.applicant?._id || app.applicant) === user?._id
          );
          setIsApplied(applied);
        }
      } catch (error) {
        toast.error(error?.message || "Could not load job details.");
      }
    };
    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);

  const applyJobHandler = async () => {
    if (!user) {
      toast.info("Please sign in to apply for this position.");
      navigate("/login");
      return;
    }
    try {
      const res = await applicationApi.applyJob(jobId, user);
      if (res.success) {
        setIsApplied(true);
        const updatedSingleJob = {
          ...singleJob,
          applications: [...(singleJob?.applications || []), { applicant: user._id }],
        };
        dispatch(setSingleJob(updatedSingleJob));
        toast.success(res.message);
      }
    } catch (error) {
      toast.error(error?.message || "Failed to submit application.");
    }
  };

  if (!singleJob) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50/70">
        <Navbar />
        <div className="flex-1 mx-auto max-w-5xl w-full px-4 py-16 text-center text-slate-500">
          Loading job details...
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all jobs
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {singleJob?.company?.logo ? (
                    <img
                      src={singleJob.company.logo}
                      alt={singleJob?.company?.name}
                      className="h-14 w-14 rounded-2xl border border-slate-200 shadow-sm"
                    />
                  ) : null}
                  <div>
                    <p className="text-sm font-semibold text-violet-600">
                      {singleJob?.company?.name}
                    </p>
                    <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {singleJob?.title}
                    </h1>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                      <MapPin className="h-4 w-4" />
                      {singleJob?.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Badge className="rounded-lg bg-blue-50 text-blue-700 font-semibold hover:bg-blue-50">
                  {singleJob?.position} Openings
                </Badge>
                <Badge className="rounded-lg bg-rose-50 text-rose-600 font-semibold hover:bg-rose-50">
                  {singleJob?.jobType}
                </Badge>
                <Badge className="rounded-lg bg-violet-50 text-violet-700 font-semibold hover:bg-violet-50">
                  {singleJob?.salary} LPA
                </Badge>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">About the Role</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{singleJob?.description}</p>
              </div>

              {Array.isArray(singleJob?.requirements) && singleJob.requirements.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Key Skills &amp; Requirements</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {singleJob.requirements.map((req, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {singleJob?.company?.description && (
                <div className="border-t border-slate-100 pt-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">
                      About {singleJob.company.name}
                    </h2>
                    {singleJob.company.website && (
                      <a
                        href={singleJob.company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:underline"
                      >
                        Careers Page <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {singleJob.company.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="sticky top-24 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-4">Job Overview</h3>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <IndianRupee className="h-4 w-4 text-violet-600" /> Compensation
                  </span>
                  <span className="font-semibold text-slate-900">{singleJob?.salary} LPA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Clock className="h-4 w-4 text-violet-600" /> Experience
                  </span>
                  <span className="font-semibold text-slate-900">
                    {singleJob?.experienceLevel ?? singleJob?.experience ?? 0}+ yrs
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Briefcase className="h-4 w-4 text-violet-600" /> Work Type
                  </span>
                  <span className="font-semibold text-slate-900">{singleJob?.jobType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Users className="h-4 w-4 text-violet-600" /> Applicants
                  </span>
                  <span className="font-semibold text-slate-900">
                    {singleJob?.applications?.length || 0} applied
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Calendar className="h-4 w-4 text-violet-600" /> Posted
                  </span>
                  <span className="font-semibold text-slate-900">
                    {singleJob?.createdAt?.split("T")[0]}
                  </span>
                </div>
              </div>

              <Button
                onClick={isApplied ? undefined : applyJobHandler}
                disabled={isApplied}
                className={`mt-6 w-full rounded-xl py-6 text-sm font-semibold shadow-sm ${
                  isApplied
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-50 cursor-default"
                    : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700"
                }`}
              >
                {isApplied ? (
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> Already Applied
                  </span>
                ) : (
                  "Apply Now"
                )}
              </Button>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default JobDescription;
