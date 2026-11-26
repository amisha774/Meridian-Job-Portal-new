import axios from "axios";
const TOKEN_STORAGE_KEY = "meridian_jwt_token";
const apiClient = axios.create({
  baseURL: "/api",
  withCredentials: true
});
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      const url = String(error?.config?.url || "");
      if (!url.includes("/auth/login") && !url.includes("/auth/register")) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    }
    return Promise.reject(error);
  }
);
const authApi = {
  register: (payload) => apiClient.post("/auth/register", payload),
  login: (payload) => apiClient.post("/auth/login", payload),
  logout: () => apiClient.post("/auth/logout"),
  me: () => apiClient.get("/auth/me"),
  updateProfile: (formData) => apiClient.put("/auth/profile", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  }),
  changePassword: (payload) => apiClient.put("/auth/password", payload)
};
const publicApi = {
  getHome: () => apiClient.get("/public/home"),
  subscribeNewsletter: (email) => apiClient.post("/public/newsletter", { email }),
  sendContact: (payload) => apiClient.post("/public/contact", payload)
};
const jobsApi = {
  list: (params = {}) => apiClient.get("/jobs", { params }),
  categories: () => apiClient.get(
    "/jobs/categories"
  ),
  recommendations: () => apiClient.get("/jobs/recommendations"),
  myJobs: () => apiClient.get("/jobs/my"),
  getById: (id) => apiClient.get(`/jobs/${id}`),
  create: (payload) => apiClient.post("/jobs", payload),
  update: (id, payload) => apiClient.put(`/jobs/${id}`, payload),
  remove: (id) => apiClient.delete(`/jobs/${id}`),
  report: (id, reason) => apiClient.post(`/jobs/${id}/report`, { reason })
};
const applicationsApi = {
  apply: (jobId, formData) => apiClient.post(
    `/applications/${jobId}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  ),
  myApplications: () => apiClient.get("/applications/my"),
  recruiterApplications: (params = {}) => apiClient.get("/applications/recruiter", {
    params
  }),
  byJob: (jobId) => apiClient.get(
    `/applications/job/${jobId}`
  ),
  getById: (id) => apiClient.get(`/applications/${id}`),
  updateStatus: (id, payload) => apiClient.put(
    `/applications/${id}/status`,
    payload
  ),
  withdraw: (id) => apiClient.delete(`/applications/${id}`)
};
const companiesApi = {
  list: (params = {}) => apiClient.get("/companies", { params }),
  myCompanies: () => apiClient.get("/companies/my"),
  getById: (id) => apiClient.get(`/companies/${id}`),
  create: (formData) => apiClient.post(
    "/companies",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  ),
  update: (id, formData) => apiClient.put(
    `/companies/${id}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  ),
  remove: (id) => apiClient.delete(`/companies/${id}`)
};
const savedJobsApi = {
  list: () => apiClient.get("/saved-jobs"),
  toggle: (jobId) => apiClient.post(`/saved-jobs/${jobId}`),
  remove: (jobId) => apiClient.delete(`/saved-jobs/${jobId}`)
};
const notificationsApi = {
  list: () => apiClient.get(
    "/notifications"
  ),
  markRead: (id) => apiClient.put(
    `/notifications/${id}/read`
  ),
  markAllRead: () => apiClient.put("/notifications/read-all"),
  remove: (id) => apiClient.delete(`/notifications/${id}`)
};
const adminApi = {
  stats: () => apiClient.get("/admin/stats"),
  users: (params = {}) => apiClient.get("/admin/users", { params }),
  toggleUserStatus: (id) => apiClient.put(
    `/admin/users/${id}/toggle-status`
  ),
  deleteUser: (id) => apiClient.delete(`/admin/users/${id}`),
  jobs: (params = {}) => apiClient.get("/admin/jobs", { params }),
  updateJobStatus: (id, status) => apiClient.put(`/admin/jobs/${id}/status`, {
    status
  }),
  deleteJob: (id) => apiClient.delete(`/admin/jobs/${id}`),
  companies: () => apiClient.get("/admin/companies"),
  applications: () => apiClient.get("/admin/applications")
};
export {
  TOKEN_STORAGE_KEY,
  adminApi,
  apiClient,
  applicationsApi,
  authApi,
  companiesApi,
  jobsApi,
  notificationsApi,
  publicApi,
  savedJobsApi
};
