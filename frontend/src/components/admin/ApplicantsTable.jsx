import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { applicationApi } from "@/services/api";
import { setAllApplicants } from "@/redux/applicationSlice";
import { Badge } from "../ui/badge";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  const dispatch = useDispatch();

  const statusHandler = async (status, id) => {
    try {
      const res = await applicationApi.updateStatus(id, status);
      if (res.success) {
        toast.success(res.message);
        if (applicants?.applications) {
          dispatch(
            setAllApplicants({
              ...applicants,
              applications: applicants.applications.map((item) =>
                item._id === id ? { ...item, status: status.toLowerCase() } : item
              ),
            })
          );
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to update status.");
    }
  };

  return (
    <Table>
      <TableCaption>A list of recent applicants</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Full Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Contact</TableHead>
          <TableHead>Resume</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {applicants?.applications?.map((item) => (
          <TableRow key={item._id}>
            <TableCell className="font-semibold text-slate-900">
              {item?.applicant?.fullname}
            </TableCell>
            <TableCell className="text-slate-600">{item?.applicant?.email}</TableCell>
            <TableCell className="text-slate-600">{item?.applicant?.phoneNumber}</TableCell>
            <TableCell>
              {item.applicant?.profile?.resume ? (
                <a
                  className="text-violet-600 font-medium hover:underline"
                  href={item?.applicant?.profile?.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item?.applicant?.profile?.resumeOriginalName || "View Resume"}
                </a>
              ) : (
                <span className="text-slate-400">NA</span>
              )}
            </TableCell>
            <TableCell>
              <Badge className="rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-100">
                {(item?.status || "pending").toUpperCase()}
              </Badge>
            </TableCell>
            <TableCell className="text-slate-500">
              {item?.createdAt?.split("T")[0] || item?.applicant?.createdAt?.split("T")[0]}
            </TableCell>
            <TableCell className="text-right">
              <Popover>
                <PopoverTrigger className="rounded-lg p-1.5 hover:bg-slate-100">
                  <MoreHorizontal className="h-4 w-4" />
                </PopoverTrigger>
                <PopoverContent align="end" className="w-32 p-1.5">
                  {shortlistingStatus.map((status) => (
                    <button
                      type="button"
                      onClick={() => statusHandler(status, item?._id)}
                      key={status}
                      className="flex w-full items-center rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      {status}
                    </button>
                  ))}
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ApplicantsTable;
