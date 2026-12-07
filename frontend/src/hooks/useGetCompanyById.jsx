import { setSingleCompany } from "@/redux/companySlice";
import { companyApi } from "@/services/api";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetCompanyById = (companyId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!companyId) return;
    const fetchSingleCompany = async () => {
      try {
        const res = await companyApi.getCompanyById(companyId);
        if (res.success) {
          dispatch(setSingleCompany(res.company));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleCompany();
  }, [companyId, dispatch]);
};

export default useGetCompanyById;
