import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/5"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {job?.company?.logo ? (
              <img
                src={job.company.logo}
                alt={job?.company?.name}
                className="h-11 w-11 rounded-xl border border-slate-100 object-cover shadow-sm"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white">
                {job?.company?.name?.[0] || "C"}
              </div>
            )}
            <div>
              <h3 className="text-sm font-bold text-slate-900">{job?.company?.name}</h3>
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3 w-3" />
                {job?.location || job?.company?.location || "India"}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-slate-100 p-1.5 text-slate-400 transition group-hover:bg-violet-50 group-hover:text-violet-600">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <h4 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
          {job?.title}
        </h4>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {job?.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        <Badge className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50">
          {job?.position} Positions
        </Badge>
        <Badge className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50">
          {job?.jobType}
        </Badge>
        <Badge className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 hover:bg-violet-50">
          {job?.salary} LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCards;
