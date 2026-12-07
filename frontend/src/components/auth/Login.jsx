import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "@/services/api";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Briefcase, GraduationCap, Loader2, Sparkles } from "lucide-react";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "student",
  });
  const { loading, user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      navigate(user.role === "recruiter" ? "/admin/companies" : "/");
    }
  }, [user, navigate]);

  const performLogin = async (creds) => {
    try {
      dispatch(setLoading(true));
      const res = await authApi.login(creds);
      if (res.success) {
        dispatch(setUser(res.user));
        toast.success(res.message);
        navigate(res.user.role === "recruiter" ? "/admin/companies" : "/");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Sign in failed.");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    performLogin(input);
  };

  return (
    <div className="min-h-screen flex flex-col hero-mesh">
      <Navbar />
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xl shadow-slate-200/60">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold text-slate-900">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-500">
              Sign in to manage applications or hire top talent
            </p>
          </div>

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <Label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                I am signing in as
              </Label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  { value: "student", label: "Candidate", icon: GraduationCap },
                  { value: "recruiter", label: "Recruiter", icon: Briefcase },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = input.role === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setInput((p) => ({ ...p, role: opt.value }))}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
                        active
                          ? "border-violet-600 bg-violet-50 text-violet-700"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={input.email}
                name="email"
                onChange={(e) => setInput({ ...input, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1.5 rounded-xl"
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={input.password}
                name="password"
                onChange={(e) => setInput({ ...input, password: e.target.value })}
                placeholder="Enter your password"
                className="mt-1.5 rounded-xl"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-5 font-semibold text-white hover:from-violet-700 hover:to-indigo-700"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-violet-600" />
              1-Click Demo Login
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() =>
                  performLogin({
                    email: "student@jobportal.in",
                    password: "Demo@1234",
                    role: "student",
                  })
                }
                className="rounded-xl text-xs font-semibold border-slate-200 hover:border-violet-300 hover:bg-violet-50"
              >
                Demo Candidate
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() =>
                  performLogin({
                    email: "recruiter@jobportal.in",
                    password: "Demo@1234",
                    role: "recruiter",
                  })
                }
                className="rounded-xl text-xs font-semibold border-slate-200 hover:border-violet-300 hover:bg-violet-50"
              >
                Demo Recruiter
              </Button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold text-violet-600 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
