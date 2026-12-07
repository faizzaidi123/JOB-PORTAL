import { setCompanies } from "@/redux/companySlice";
import { companyApi } from "@/services/api";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useGetAllCompanies = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await companyApi.getCompanies(user?._id);
        if (res.success) {
          dispatch(setCompanies(res.companies));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchCompanies();
  }, [user?._id, dispatch]);
};

export default useGetAllCompanies;
