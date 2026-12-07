import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import {
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Palette,
  Server,
  Smartphone,
} from "lucide-react";

const CATEGORIES = [
  { label: "Frontend Developer", icon: Code2, count: "4 roles" },
  { label: "Backend Developer", icon: Server, count: "3 roles" },
  { label: "FullStack Developer", icon: Layers, count: "3 roles" },
  { label: "Data Science", icon: BarChart3, count: "2 roles" },
  { label: "DevOps", icon: Cloud, count: "2 roles" },
  { label: "AI / ML", icon: Cpu, count: "2 roles" },
  { label: "Designer", icon: Palette, count: "2 roles" },
  { label: "Mobile Developer", icon: Smartphone, count: "1 role" },
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Explore by Specialty</h2>
          <p className="text-sm text-slate-500">Jump straight into roles tailored to your skillset</p>
        </div>
      </div>

      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent className="-ml-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <CarouselItem
                key={cat.label}
                className="pl-3 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
              >
                <button
                  type="button"
                  onClick={() => searchJobHandler(cat.label)}
                  className="group flex w-full items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{cat.label}</p>
                    <p className="text-xs text-slate-500">{cat.count}</p>
                  </div>
                </button>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="-left-3 hidden sm:flex" />
        <CarouselNext className="-right-3 hidden sm:flex" />
      </Carousel>
    </section>
  );
};

export default CategoryCarousel;
