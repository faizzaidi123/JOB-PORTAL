import { setAllAdminJobs } from "@/redux/jobSlice";
import { jobApi } from "@/services/api";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useGetAllAdminJobs = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    const fetchAllAdminJobs = async () => {
      try {
        const res = await jobApi.getAdminJobs(user?._id);
        if (res.success) {
          dispatch(setAllAdminJobs(res.jobs));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllAdminJobs();
  }, [user?._id, dispatch]);
};

export default useGetAllAdminJobs;
