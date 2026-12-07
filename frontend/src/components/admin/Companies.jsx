import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "@/redux/companySlice";
import { Plus } from "lucide-react";

const Companies = () => {
  useGetAllCompanies();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchCompanyByText(input));
  }, [input, dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Companies</h1>
            <p className="text-sm text-slate-500">Manage employer profiles for your job postings</p>
          </div>
          <div className="flex items-center gap-3">
            <Input
              className="w-56 rounded-xl bg-white"
              placeholder="Filter by company name..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button
              onClick={() => navigate("/admin/companies/create")}
              className="rounded-xl bg-violet-600 hover:bg-violet-700 gap-1.5"
            >
              <Plus className="h-4 w-4" /> New Company
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <CompaniesTable />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Companies;
