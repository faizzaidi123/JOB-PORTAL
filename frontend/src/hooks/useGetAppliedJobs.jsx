import { setAllAppliedJobs } from "@/redux/jobSlice";
import { applicationApi } from "@/services/api";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useGetAppliedJobs = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const res = await applicationApi.getAppliedJobs(user?._id);
        if (res.success) {
          dispatch(setAllAppliedJobs(res.application));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAppliedJobs();
  }, [user?._id, dispatch]);
};

export default useGetAppliedJobs;
