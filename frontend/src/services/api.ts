import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");
    }
    return Promise.reject(error);
  }
);

export const projectsApi = {
  getAll: (params?: any) => api.get("/projects", { params }),
  getFeatured: () => api.get("/projects/featured"),
  getById: (id: string) => api.get(`/projects/${id}`),
  getStats: () => api.get("/projects/stats/overview"),
};

export const contactApi = {
  submit: (data: any) => api.post("/contact", data),
  getAll: (params?: any) => api.get("/contact", { params }),
  getById: (id: string) => api.get(`/contact/${id}`),
  updateStatus: (id: string, status: string) =>
    api.put(`/contact/${id}/status`, { status }),
  delete: (id: string) => api.delete(`/contact/${id}`),
  getStats: () => api.get("/contact/stats/overview"),
};

export const resumeApi = {
  download: () => api.get("/resume"),
  getInfo: () => api.get("/resume/info"),
  downloadResume: async () => {
    try {
      const response = await api.get("/resume", {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "yashpatel_resume.pdf";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      return { success: true };
    } catch (error) {
      console.error("Error downloading resume:", error);
      return { success: false, error: error.message };
    }
  },
};

export const adminApi = {
  login: (credentials: { email: string; password: string }) =>
    api.post("/admin/login", credentials),
  getProfile: () => api.get("/admin/profile"),
  getDashboard: () => api.get("/admin/dashboard"),
  uploadResume: (file: File) => {
    const formData = new FormData();
    formData.append("resume", file);
    return api.post("/admin/upload/resume", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    return api.post("/admin/upload/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export const projectManagementApi = {
  create: (data: any) => api.post("/projects", data),
  update: (id: string, data: any) => api.put(`/projects/${id}`, data),
  delete: (id: string) => api.delete(`/projects/${id}`),
};

export default api;
