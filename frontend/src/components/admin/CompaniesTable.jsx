import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector((store) => store.company);
  const [filterCompany, setFilterCompany] = useState(companies || []);
  const navigate = useNavigate();

  useEffect(() => {
    const filteredCompany = (companies || []).filter((company) => {
      if (!searchCompanyByText) return true;
      return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());
    });
    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText]);

  return (
    <Table>
      <TableCaption>A list of your registered companies</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Logo</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filterCompany?.map((company) => (
          <TableRow key={company._id}>
            <TableCell>
              <Avatar className="h-10 w-10 rounded-xl border border-slate-200">
                {company.logo ? <AvatarImage src={company.logo} alt={company.name} /> : null}
                <AvatarFallback className="rounded-xl bg-violet-600 font-bold text-white">
                  {company.name?.[0] || "C"}
                </AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell className="font-semibold text-slate-900">{company.name}</TableCell>
            <TableCell className="text-slate-600">{company.location || "India"}</TableCell>
            <TableCell className="text-slate-500">{company.createdAt?.split("T")[0]}</TableCell>
            <TableCell className="text-right">
              <Popover>
                <PopoverTrigger className="rounded-lg p-1.5 hover:bg-slate-100">
                  <MoreHorizontal className="h-4 w-4" />
                </PopoverTrigger>
                <PopoverContent align="end" className="w-36 p-1.5">
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/companies/${company._id}`)}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <Edit2 className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default CompaniesTable;
