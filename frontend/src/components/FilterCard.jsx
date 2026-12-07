import React from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { RotateCcw } from "lucide-react";

const FILTER_GROUPS = [
  {
    key: "location",
    title: "Location",
    options: ["Bangalore", "Delhi NCR", "Hyderabad", "Pune", "Mumbai", "Remote"],
  },
  {
    key: "role",
    title: "Specialty",
    options: [
      "Frontend",
      "Backend",
      "FullStack",
      "Data Science",
      "DevOps",
      "Designer",
    ],
  },
  {
    key: "salary",
    title: "Salary Range",
    options: ["0 - 15 LPA", "15 - 30 LPA", "30+ LPA"],
  },
];

const FilterCard = ({ filters, setFilters, onClear }) => {
  const hasAny = Boolean(filters.location || filters.role || filters.salary);

  return (
    <div className="sticky top-20 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h2 className="font-bold text-base text-slate-900">Filter Jobs</h2>
        {hasAny && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700"
          >
            <RotateCcw className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      <div className="mt-4 space-y-5">
        {FILTER_GROUPS.map((group) => (
          <div key={group.key}>
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              {group.title}
            </h3>
            <RadioGroup
              value={filters[group.key] || ""}
              onValueChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  [group.key]: prev[group.key] === value ? "" : value,
                }))
              }
              className="space-y-2"
            >
              {group.options.map((item, idx) => {
                const itemId = `${group.key}-${idx}`;
                const checked = filters[group.key] === item;
                return (
                  <div key={item} className="flex items-center space-x-2.5">
                    <RadioGroupItem value={item} id={itemId} />
                    <Label
                      htmlFor={itemId}
                      onClick={() => {
                        if (checked) {
                          setFilters((prev) => ({ ...prev, [group.key]: "" }));
                        }
                      }}
                      className={`cursor-pointer text-sm ${
                        checked ? "font-semibold text-violet-700" : "font-normal text-slate-700"
                      }`}
                    >
                      {item}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterCard;
