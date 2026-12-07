import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);

  if (!allAppliedJobs || allAppliedJobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
        You haven&apos;t applied to any jobs yet.{" "}
        <Link to="/jobs" className="font-semibold text-violet-600 hover:underline">
          Explore open positions
        </Link>
      </div>
    );
  }

  return (
    <Table>
      <TableCaption>A list of your applied jobs</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Job Role</TableHead>
          <TableHead>Company</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {allAppliedJobs.map((appliedJob) => {
          const status = (appliedJob?.status || "pending").toLowerCase();
          const badgeClass =
            status === "rejected"
              ? "bg-rose-50 text-rose-700 hover:bg-rose-50"
              : status === "pending"
              ? "bg-amber-50 text-amber-700 hover:bg-amber-50"
              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-50";
          return (
            <TableRow key={appliedJob._id}>
              <TableCell className="text-slate-600">
                {appliedJob?.createdAt?.split("T")[0]}
              </TableCell>
              <TableCell className="font-semibold text-slate-900">
                <Link
                  to={`/description/${appliedJob?.job?._id}`}
                  className="hover:text-violet-600 hover:underline"
                >
                  {appliedJob.job?.title}
                </Link>
              </TableCell>
              <TableCell className="text-slate-600">
                {appliedJob.job?.company?.name}
              </TableCell>
              <TableCell className="text-right">
                <Badge className={`rounded-lg font-semibold ${badgeClass}`}>
                  {status.toUpperCase()}
                </Badge>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default AppliedJobTable;
