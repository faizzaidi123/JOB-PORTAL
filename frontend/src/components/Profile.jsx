import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, FileText, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
import { Link } from "react-router-dom";

const getInitials = (name) =>
  String(name || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50/70">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm max-w-md w-full">
            <h2 className="text-xl font-bold text-slate-900">Sign in to view your profile</h2>
            <p className="mt-2 text-sm text-slate-500">
              Track your applied jobs, skills, and resume in one place.
            </p>
            <Link to="/login">
              <Button className="mt-5 rounded-xl bg-violet-600 hover:bg-violet-700">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
          <div className="h-28 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600" />
          <div className="px-6 pb-8 sm:px-8">
            <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <Avatar className="h-24 w-24 border-4 border-white shadow-md">
                  {user?.profile?.profilePhoto ? (
                    <AvatarImage src={user.profile.profilePhoto} alt={user.fullname} />
                  ) : null}
                  <AvatarFallback className="bg-slate-900 text-2xl font-bold text-white">
                    {getInitials(user?.fullname)}
                  </AvatarFallback>
                </Avatar>
                <div className="pb-1">
                  <h1 className="text-2xl font-extrabold text-slate-900">{user?.fullname}</h1>
                  <p className="text-sm text-slate-600">{user?.profile?.bio || "Tech Candidate"}</p>
                </div>
              </div>
              <Button
                onClick={() => setOpen(true)}
                variant="outline"
                className="rounded-xl border-slate-200 gap-2"
              >
                <Pen className="h-4 w-4" /> Edit Profile
              </Button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-slate-100 pt-6 text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-violet-600" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Contact className="h-4 w-4 text-violet-600" />
                <span>{user?.phoneNumber || "Not provided"}</span>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Skills</h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {user?.profile?.skills?.length > 0 ? (
                  user.profile.skills.map((item, index) => (
                    <Badge
                      key={index}
                      className="rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-50"
                    >
                      {item}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-slate-400">No skills added yet</span>
                )}
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Resume</h2>
              {user?.profile?.resumeOriginalName ? (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={user?.profile?.resume}
                  className="mt-2 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50"
                >
                  <FileText className="h-4 w-4" />
                  {user.profile.resumeOriginalName}
                </a>
              ) : (
                <p className="mt-1 text-sm text-slate-400">No resume uploaded</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Applied Jobs</h2>
          <AppliedJobTable />
        </div>
      </main>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
      <Footer />
    </div>
  );
};

export default Profile;
