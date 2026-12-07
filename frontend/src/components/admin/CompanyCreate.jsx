import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { companyApi } from "@/services/api";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  const registerNewCompany = async () => {
    try {
      const res = await companyApi.registerCompany(companyName, user?._id);
      if (res?.success) {
        dispatch(setSingleCompany(res.company));
        toast.success(res.message);
        navigate(`/admin/companies/${res.company._id}`);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to register company.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-2xl px-4 py-12">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">Register a Company</h1>
          <p className="mt-1 text-sm text-slate-500">
            Give your company a name. You can update its details and logo on the next step.
          </p>

          <div className="mt-6">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              type="text"
              className="mt-2 rounded-xl"
              placeholder="e.g. Razorpay, Stripe, Acme Labs"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => navigate("/admin/companies")}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={registerNewCompany}
              className="rounded-xl bg-violet-600 hover:bg-violet-700"
            >
              Continue
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CompanyCreate;
