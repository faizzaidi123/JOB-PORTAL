const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/$/, "");

export const USER_API_END_POINT = BASE_URL ? `${BASE_URL}/api/v1/user` : "/api/v1/user";
export const JOB_API_END_POINT = BASE_URL ? `${BASE_URL}/api/v1/job` : "/api/v1/job";
export const APPLICATION_API_END_POINT = BASE_URL ? `${BASE_URL}/api/v1/application` : "/api/v1/application";
export const COMPANY_API_END_POINT = BASE_URL ? `${BASE_URL}/api/v1/company` : "/api/v1/company";
