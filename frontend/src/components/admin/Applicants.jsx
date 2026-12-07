import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import ApplicantsTable from "./ApplicantsTable";
import { applicationApi } from "@/services/api";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.application);

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await applicationApi.getApplicants(params.id);
        if (res.success) {
          dispatch(setAllApplicants(res.job));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();
  }, [params.id, dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Applicants ({applicants?.applications?.length || 0})
          </h1>
          <p className="text-sm text-slate-500">
            {applicants?.title ? `Candidates who applied for ${applicants.title}` : "Review candidates"}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <ApplicantsTable />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Applicants;
