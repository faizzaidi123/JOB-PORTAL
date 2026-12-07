import React, { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { BriefcaseBusiness, LogOut, Menu, User2, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authApi } from "@/services/api";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const getInitials = (name) =>
  String(name || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await authApi.logout();
      if (res.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.message);
      }
    } catch (error) {
      toast.error(error?.message || "Failed to logout.");
    }
  };

  const navItems =
    user && user.role === "recruiter"
      ? [
          { to: "/admin/companies", label: "Companies" },
          { to: "/admin/jobs", label: "Posted Jobs" },
        ]
      : [
          { to: "/", label: "Home" },
          { to: "/jobs", label: "Jobs" },
          { to: "/browse", label: "Browse" },
        ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm shadow-violet-600/25 transition-transform group-hover:scale-105">
            <BriefcaseBusiness className="h-5 w-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Job<span className="text-violet-600">Portal</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-violet-50 text-violet-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {!user ? (
            <div className="flex items-center gap-2.5">
              <Link to="/login">
                <Button variant="outline" className="rounded-xl border-slate-200 font-medium">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="rounded-xl bg-violet-600 font-medium text-white shadow-sm shadow-violet-600/25 hover:bg-violet-700">
                  Get Started
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white p-1 pr-3 transition hover:border-violet-300 hover:shadow-sm"
                >
                  <Avatar className="h-8 w-8">
                    {user?.profile?.profilePhoto ? (
                      <AvatarImage src={user.profile.profilePhoto} alt={user.fullname} />
                    ) : null}
                    <AvatarFallback className="bg-gradient-to-br from-violet-600 to-indigo-600 text-xs font-bold text-white">
                      {getInitials(user?.fullname)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-slate-700 max-w-[120px] truncate">
                    {user?.fullname}
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-72 rounded-2xl border-slate-200 p-4 shadow-xl">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <Avatar className="h-11 w-11">
                    {user?.profile?.profilePhoto ? (
                      <AvatarImage src={user.profile.profilePhoto} alt={user.fullname} />
                    ) : null}
                    <AvatarFallback className="bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
                      {getInitials(user?.fullname)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="truncate text-sm font-semibold text-slate-900">
                        {user?.fullname}
                      </h4>
                      <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-700">
                        {user?.role}
                      </span>
                    </div>
                    <p className="truncate text-xs text-slate-500">
                      {user?.profile?.bio || user?.email}
                    </p>
                  </div>
                </div>

                <div className="mt-2 flex flex-col gap-1">
                  {user?.role === "student" && (
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      <User2 className="h-4 w-4 text-slate-500" />
                      View Profile & Applications
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={logoutHandler}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-violet-50 text-violet-700" : "text-slate-700 hover:bg-slate-50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {!user ? (
            <div className="flex gap-2 pt-2">
              <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" className="w-full rounded-xl">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button className="w-full rounded-xl bg-violet-600 hover:bg-violet-700">
                  Get Started
                </Button>
              </Link>
            </div>
          ) : (
            <div className="pt-2 border-t border-slate-100 space-y-1">
              {user?.role === "student" && (
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Profile & Applications
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  logoutHandler();
                }}
                className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
