import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { jobApi } from "@/services/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";

const PostJob = () => {
  useGetAllCompanies();
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "Full-Time",
    experience: "1",
    position: 1,
    companyId: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);
  const { user } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const selectChangeHandler = (value) => {
    const selectedCompany = companies.find((company) => company._id === value);
    if (selectedCompany) {
      setInput({ ...input, companyId: selectedCompany._id });
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await jobApi.postJob(input, user?._id);
      if (res.success) {
        toast.success(res.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to post job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-10">
        <form
          onSubmit={submitHandler}
          className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm space-y-5"
        >
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Post a New Job</h1>
            <p className="text-sm text-slate-500">Publish an open role to the job board</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label>Job Title</Label>
              <Input
                type="text"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                placeholder="e.g. Senior React Developer"
                className="mt-1.5 rounded-xl"
                required
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                placeholder="e.g. Bangalore / Remote"
                className="mt-1.5 rounded-xl"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Description</Label>
              <Input
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                placeholder="Role responsibilities and impact"
                className="mt-1.5 rounded-xl"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Requirements (comma separated)</Label>
              <Input
                type="text"
                name="requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                placeholder="React, TypeScript, Node.js"
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label>Salary (LPA)</Label>
              <Input
                type="number"
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                placeholder="24"
                className="mt-1.5 rounded-xl"
                required
              />
            </div>
            <div>
              <Label>Job Type</Label>
              <Input
                type="text"
                name="jobType"
                value={input.jobType}
                onChange={changeEventHandler}
                placeholder="Full-Time / Remote / Hybrid"
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label>Experience (Years)</Label>
              <Input
                type="number"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div>
              <Label>No. of Positions</Label>
              <Input
                type="number"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className="mt-1.5 rounded-xl"
              />
            </div>

            {companies?.length > 0 && (
              <div className="sm:col-span-2">
                <Label>Company</Label>
                <div className="mt-1.5">
                  <Select onValueChange={selectChangeHandler}>
                    <SelectTrigger className="w-full rounded-xl">
                      <SelectValue placeholder="Select a Company" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {companies.map((company) => (
                          <SelectItem key={company._id} value={company._id}>
                            {company.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading || !companies?.length}
            className="w-full rounded-xl bg-violet-600 py-5 font-semibold hover:bg-violet-700"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Publishing...
              </>
            ) : (
              "Post New Job"
            )}
          </Button>

          {companies?.length === 0 && (
            <p className="text-xs text-rose-600 font-semibold text-center">
              Please register a company first before posting a job.
            </p>
          )}
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default PostJob;
