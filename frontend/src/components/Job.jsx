import React, { useState } from "react";
import { Button } from "./ui/button";
import { Bookmark, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { jobApi } from "@/services/api";
import { toast } from "sonner";

const Job = ({ job }) => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(() => jobApi.getBookmarkedIds().includes(job?._id));

  const daysAgoFunction = (isoDate) => {
    if (!isoDate) return 0;
    const diff = Date.now() - new Date(isoDate).getTime();
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  };

  const toggleSave = (e) => {
    e.stopPropagation();
    const res = jobApi.toggleBookmark(job?._id);
    setSaved(res.saved);
    toast.success(res.saved ? "Saved to your bookmarks!" : "Removed from bookmarks.");
  };

  const daysAgo = daysAgoFunction(job?.createdAt);

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg">
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {daysAgo === 0 ? "Posted today" : `${daysAgo}d ago`}
          </span>
          <Button
            type="button"
            onClick={toggleSave}
            variant="outline"
            size="icon"
            aria-label="Save job"
            className={`h-8 w-8 rounded-full border-slate-200 ${
              saved ? "border-violet-300 bg-violet-50 text-violet-600" : "text-slate-500"
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? "fill-violet-600" : ""}`} />
          </Button>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Avatar className="h-11 w-11 rounded-xl border border-slate-200">
            {job?.company?.logo ? (
              <AvatarImage src={job.company.logo} alt={job?.company?.name} />
            ) : null}
            <AvatarFallback className="rounded-xl bg-violet-600 font-bold text-white">
              {job?.company?.name?.[0] || "C"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-slate-900">{job?.company?.name}</h3>
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3 w-3 shrink-0" />
              {job?.location || "India"}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <h2 className="text-lg font-bold text-slate-900">{job?.title}</h2>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {job?.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge className="rounded-lg bg-blue-50 text-blue-700 font-semibold hover:bg-blue-50">
            {job?.position} Positions
          </Badge>
          <Badge className="rounded-lg bg-rose-50 text-rose-600 font-semibold hover:bg-rose-50">
            {job?.jobType}
          </Badge>
          <Badge className="rounded-lg bg-violet-50 text-violet-700 font-semibold hover:bg-violet-50">
            {job?.salary} LPA
          </Badge>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
          className="flex-1 rounded-xl border-slate-200 font-semibold hover:border-violet-300 hover:bg-violet-50/50"
        >
          View Details
        </Button>
        <Button
          onClick={toggleSave}
          className={`flex-1 rounded-xl font-semibold ${
            saved
              ? "bg-violet-100 text-violet-700 hover:bg-violet-200"
              : "bg-violet-600 text-white hover:bg-violet-700"
          }`}
        >
          {saved ? "Saved" : "Save For Later"}
        </Button>
      </div>
    </div>
  );
};

export default Job;
