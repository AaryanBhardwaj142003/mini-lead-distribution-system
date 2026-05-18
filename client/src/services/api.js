import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const leadAPI = {
  createLead: (data) => api.post('/leads', data),
  getAllLeads: (params) => api.get('/leads/all', { params }),
  getLeadById: (id) => api.get(`/leads/${id}`),
  updateLeadStatus: (id, status) => api.patch(`/leads/${id}/status`, { status }),
  updateLead: (id, data) => api.put(`/leads/${id}`, data),
  deleteLead: (id) => api.delete(`/leads/${id}`),
  getAgentLeads: (params) => api.get('/leads/agent/my-leads', { params }),
  bulkAssignLeads: () => api.get('/leads/stats/assign'),
};

export const adminAPI = {
  getAgents: () => api.get('/admin/agents'),
  getAgentStats: () => api.get('/admin/agents/stats'),
  removeAgent: (id) => api.delete(`/admin/agents/${id}`),
  deactivateAgent: (id) => api.patch(`/admin/agents/${id}/deactivate`),
  activateAgent: (id) => api.patch(`/admin/agents/${id}/activate`),
};

export default api;
