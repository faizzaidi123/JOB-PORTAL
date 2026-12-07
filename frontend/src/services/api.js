import axios from "axios";
import {
  DEMO_USERS,
  SEEDED_APPLICATIONS,
  SEEDED_COMPANIES,
  SEEDED_JOBS,
} from "@/data/mockData";

const STORAGE_KEY = "jobportal_db_v1";
const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/$/, "");
const USE_REMOTE_API = Boolean(API_BASE);

function clone(val) {
  return JSON.parse(JSON.stringify(val));
}

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.jobs) && Array.isArray(parsed.companies)) {
        return parsed;
      }
    }
  } catch {
    // ignore storage corruption and reset cleanly
  }
  const initial = {
    users: clone(DEMO_USERS),
    companies: clone(SEEDED_COMPANIES),
    jobs: clone(SEEDED_JOBS),
    applications: clone(SEEDED_APPLICATIONS),
    bookmarks: ["job_02", "job_07"],
    currentUserId: null,
  };
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage quota errors
  }
}

function sanitizeUser(user) {
  if (!user) return null;
  const copy = clone(user);
  delete copy.password;
  return copy;
}

function hydrateJob(job, db) {
  const company =
    typeof job.company === "object" && job.company !== null
      ? db.companies.find((c) => c._id === job.company._id) || job.company
      : db.companies.find((c) => c._id === job.company) || {
          _id: "comp_default",
          name: "Tech Company",
          location: job.location || "India",
          logo: "",
        };

  const jobApps = db.applications
    .filter((a) => (a.job?._id || a.job) === job._id)
    .map((a) => ({
      _id: a._id,
      applicant: a.applicant?._id || a.applicant,
      status: a.status,
      createdAt: a.createdAt,
    }));

  return {
    ...job,
    company,
    applications: jobApps,
  };
}

export const authApi = {
  async login({ email, password, role }) {
    if (USE_REMOTE_API) {
      const res = await axios.post(
        `${API_BASE}/api/v1/user/login`,
        { email, password, role },
        { headers: { "Content-Type": "application/json" }, withCredentials: true }
      );
      return res.data;
    }

    const db = loadDb();
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const found = db.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!found) {
      throw new Error("Invalid email or password.");
    }
    if (role && found.role !== role) {
      throw new Error(`Account is registered as ${found.role}, please switch role.`);
    }
    db.currentUserId = found._id;
    saveDb(db);
    return {
      success: true,
      message: `Welcome back, ${found.fullname}!`,
      user: sanitizeUser(found),
    };
  },

  async signup({ fullname, email, phoneNumber, password, role }) {
    if (USE_REMOTE_API) {
      const formData = new FormData();
      formData.append("fullname", fullname);
      formData.append("email", email);
      formData.append("phoneNumber", phoneNumber);
      formData.append("password", password);
      formData.append("role", role);
      const res = await axios.post(`${API_BASE}/api/v1/user/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!fullname || !normalizedEmail || !password || !role) {
      throw new Error("Please fill in all required fields and select a role.");
    }
    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      _id: `user_${Date.now()}`,
      fullname: fullname.trim(),
      email: normalizedEmail,
      phoneNumber: phoneNumber || "",
      password,
      role,
      createdAt: new Date().toISOString(),
      profile: {
        bio: role === "recruiter" ? "Hiring lead looking for top talent." : "Passionate developer open to exciting roles.",
        skills: role === "student" ? ["JavaScript", "React", "Node.js"] : [],
        resume: "",
        resumeOriginalName: "",
        profilePhoto: "",
      },
    };
    db.users.push(newUser);
    saveDb(db);
    return {
      success: true,
      message: "Account created successfully! Please sign in.",
      user: sanitizeUser(newUser),
    };
  },

  async logout() {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/user/logout`, { withCredentials: true });
      return res.data;
    }
    const db = loadDb();
    db.currentUserId = null;
    saveDb(db);
    return { success: true, message: "Logged out successfully." };
  },

  async updateProfile({ fullname, email, phoneNumber, bio, skills, file }, currentUserId) {
    if (USE_REMOTE_API) {
      const formData = new FormData();
      formData.append("fullname", fullname);
      formData.append("email", email);
      formData.append("phoneNumber", phoneNumber);
      formData.append("bio", bio);
      formData.append("skills", Array.isArray(skills) ? skills.join(",") : skills);
      if (file instanceof File) formData.append("file", file);
      const res = await axios.post(`${API_BASE}/api/v1/user/profile/update`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const targetId = currentUserId || db.currentUserId;
    const idx = db.users.findIndex((u) => u._id === targetId);
    if (idx === -1) {
      throw new Error("Please login to update your profile.");
    }

    const existing = db.users[idx];
    const parsedSkills = Array.isArray(skills)
      ? skills
      : String(skills || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const updated = {
      ...existing,
      fullname: fullname?.trim() || existing.fullname,
      email: email?.trim() || existing.email,
      phoneNumber: phoneNumber || existing.phoneNumber,
      profile: {
        ...existing.profile,
        bio: bio ?? existing.profile.bio,
        skills: parsedSkills,
        resume:
          file instanceof File
            ? URL.createObjectURL(file)
            : existing.profile.resume,
        resumeOriginalName:
          file instanceof File
            ? file.name
            : existing.profile.resumeOriginalName,
      },
    };
    db.users[idx] = updated;
    saveDb(db);
    return {
      success: true,
      message: "Profile updated successfully.",
      user: sanitizeUser(updated),
    };
  },
};

export const jobApi = {
  async getAllJobs(keyword = "") {
    if (USE_REMOTE_API) {
      const res = await axios.get(
        `${API_BASE}/api/v1/job/get?keyword=${encodeURIComponent(keyword)}`,
        { withCredentials: true }
      );
      return res.data;
    }

    const db = loadDb();
    const q = String(keyword || "").trim().toLowerCase();
    const hydrated = db.jobs.map((j) => hydrateJob(j, db));
    const filtered = !q
      ? hydrated
      : hydrated.filter(
          (job) =>
            job.title?.toLowerCase().includes(q) ||
            job.description?.toLowerCase().includes(q) ||
            job.location?.toLowerCase().includes(q) ||
            job.jobType?.toLowerCase().includes(q) ||
            job.company?.name?.toLowerCase().includes(q) ||
            job.requirements?.some((r) => r.toLowerCase().includes(q))
        );

    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { success: true, jobs: filtered };
  },

  async getJobById(jobId) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/job/get/${jobId}`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const job = db.jobs.find((j) => j._id === jobId);
    if (!job) throw new Error("Job not found.");
    return { success: true, job: hydrateJob(job, db) };
  },

  async getAdminJobs(currentUserId) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/job/getadminjobs`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const uid = currentUserId || db.currentUserId;
    const jobs = db.jobs
      .filter((j) => !uid || j.created_by === uid || j.created_by === "user_recruiter_demo")
      .map((j) => hydrateJob(j, db))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { success: true, jobs };
  },

  async postJob(payload, currentUserId) {
    if (USE_REMOTE_API) {
      const res = await axios.post(`${API_BASE}/api/v1/job/post`, payload, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const company = db.companies.find((c) => c._id === payload.companyId);
    if (!company) throw new Error("Please select a valid company.");
    if (!payload.title || !payload.description || !payload.location || !payload.salary) {
      throw new Error("Please fill in all required job details.");
    }

    const newJob = {
      _id: `job_${Date.now()}`,
      title: payload.title.trim(),
      description: payload.description.trim(),
      requirements: String(payload.requirements || "")
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean),
      salary: Number(payload.salary) || 12,
      experienceLevel: Number(payload.experience) || 0,
      location: payload.location.trim(),
      jobType: payload.jobType?.trim() || "Full-Time",
      position: Number(payload.position) || 1,
      company,
      created_by: currentUserId || db.currentUserId || "user_recruiter_demo",
      createdAt: new Date().toISOString(),
      applications: [],
    };
    db.jobs.unshift(newJob);
    saveDb(db);
    return { success: true, message: "New job published successfully.", job: hydrateJob(newJob, db) };
  },

  getBookmarkedIds() {
    const db = loadDb();
    return db.bookmarks || [];
  },

  toggleBookmark(jobId) {
    const db = loadDb();
    const set = new Set(db.bookmarks || []);
    let saved = false;
    if (set.has(jobId)) {
      set.delete(jobId);
      saved = false;
    } else {
      set.add(jobId);
      saved = true;
    }
    db.bookmarks = Array.from(set);
    saveDb(db);
    return { saved, bookmarks: db.bookmarks };
  },
};

export const applicationApi = {
  async applyJob(jobId, currentUser) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/application/apply/${jobId}`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    if (!currentUser?._id) {
      throw new Error("Please sign in to apply for this job.");
    }
    const job = db.jobs.find((j) => j._id === jobId);
    if (!job) throw new Error("Job not found.");

    const already = db.applications.some(
      (a) => (a.job?._id || a.job) === jobId && (a.applicant?._id || a.applicant) === currentUser._id
    );
    if (already) {
      throw new Error("You have already applied to this position.");
    }

    const applicantObj = db.users.find((u) => u._id === currentUser._id) || currentUser;
    const newApp = {
      _id: `app_${Date.now()}`,
      job: hydrateJob(job, db),
      applicant: sanitizeUser(applicantObj),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    db.applications.unshift(newApp);
    saveDb(db);
    return { success: true, message: "Application submitted successfully!", application: newApp };
  },

  async getAppliedJobs(currentUserId) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/application/get`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const uid = currentUserId || db.currentUserId;
    if (!uid) return { success: true, application: [] };

    const apps = db.applications
      .filter((a) => (a.applicant?._id || a.applicant) === uid)
      .map((a) => {
        const job = db.jobs.find((j) => j._id === (a.job?._id || a.job)) || a.job;
        return {
          ...a,
          job: job ? hydrateJob(job, db) : a.job,
        };
      });
    return { success: true, application: apps };
  },

  async getApplicants(jobId) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/application/${jobId}/applicants`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const job = db.jobs.find((j) => j._id === jobId);
    if (!job) throw new Error("Job not found.");
    const apps = db.applications
      .filter((a) => (a.job?._id || a.job) === jobId)
      .map((a) => {
        const appUser =
          db.users.find((u) => u._id === (a.applicant?._id || a.applicant)) || a.applicant;
        return {
          ...a,
          applicant: sanitizeUser(appUser),
        };
      });
    return {
      success: true,
      job: {
        ...hydrateJob(job, db),
        applications: apps,
      },
    };
  },

  async updateStatus(applicationId, status) {
    if (USE_REMOTE_API) {
      const res = await axios.post(
        `${API_BASE}/api/v1/application/status/${applicationId}/update`,
        { status },
        { withCredentials: true }
      );
      return res.data;
    }

    const db = loadDb();
    const idx = db.applications.findIndex((a) => a._id === applicationId);
    if (idx === -1) throw new Error("Application not found.");
    db.applications[idx].status = String(status).toLowerCase();
    saveDb(db);
    return {
      success: true,
      message: `Applicant marked as ${status}.`,
      application: db.applications[idx],
    };
  },
};

export const companyApi = {
  async getCompanies(currentUserId) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/company/get`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const uid = currentUserId || db.currentUserId;
    const companies = db.companies.filter(
      (c) => !uid || c.userId === uid || c.userId === "user_recruiter_demo"
    );
    return { success: true, companies };
  },

  async getCompanyById(companyId) {
    if (USE_REMOTE_API) {
      const res = await axios.get(`${API_BASE}/api/v1/company/get/${companyId}`, {
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const company = db.companies.find((c) => c._id === companyId);
    if (!company) throw new Error("Company not found.");
    return { success: true, company };
  },

  async registerCompany(companyName, currentUserId) {
    if (USE_REMOTE_API) {
      const res = await axios.post(
        `${API_BASE}/api/v1/company/register`,
        { companyName },
        { headers: { "Content-Type": "application/json" }, withCredentials: true }
      );
      return res.data;
    }

    const db = loadDb();
    const name = String(companyName || "").trim();
    if (!name) throw new Error("Company name is required.");
    if (db.companies.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      throw new Error("This company name is already registered.");
    }
    const initials = name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");
    const newCompany = {
      _id: `comp_${Date.now()}`,
      name,
      description: "",
      website: "",
      location: "India",
      logo: `data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="#6D28D9"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="34">${initials || "C"}</text></svg>`
      )}`,
      userId: currentUserId || db.currentUserId || "user_recruiter_demo",
      createdAt: new Date().toISOString(),
    };
    db.companies.unshift(newCompany);
    saveDb(db);
    return {
      success: true,
      message: "Company registered successfully.",
      company: newCompany,
    };
  },

  async updateCompany(companyId, { name, description, website, location, file }) {
    if (USE_REMOTE_API) {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("website", website);
      formData.append("location", location);
      if (file instanceof File) formData.append("file", file);
      const res = await axios.put(`${API_BASE}/api/v1/company/update/${companyId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      return res.data;
    }

    const db = loadDb();
    const idx = db.companies.findIndex((c) => c._id === companyId);
    if (idx === -1) throw new Error("Company not found.");
    const existing = db.companies[idx];
    const updated = {
      ...existing,
      name: name?.trim() || existing.name,
      description: description ?? existing.description,
      website: website ?? existing.website,
      location: location ?? existing.location,
      logo: file instanceof File ? URL.createObjectURL(file) : existing.logo,
    };
    db.companies[idx] = updated;
    db.jobs = db.jobs.map((j) =>
      (j.company?._id || j.company) === companyId ? { ...j, company: updated } : j
    );
    saveDb(db);
    return {
      success: true,
      message: "Company information updated.",
      company: updated,
    };
  },
};
