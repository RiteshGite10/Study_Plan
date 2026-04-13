import api from './axiosConfig';

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Study Plans APIs
export const studyPlanAPI = {
  create: (data) => api.post('/study-plans', data),
  getAll: () => api.get('/study-plans'),
  getOne: (id) => api.get(`/study-plans/${id}`),
  update: (id, data) => api.put(`/study-plans/${id}`, data),
  delete: (id) => api.delete(`/study-plans/${id}`),
  getPerformance: (days = 30) => api.get(`/study-plans/performance?days=${days}`),
};

// Progress APIs
export const progressAPI = {
  log: (data) => api.post('/progress', data),
  getAll: (days = 30) => api.get(`/progress?days=${days}`),
  getDashboardStats: () => api.get('/progress/stats/dashboard'),
};

// Goals APIs
export const goalsAPI = {
  create: (data) => api.post('/goals', data),
  getAll: () => api.get('/goals'),
  update: (id, data) => api.put(`/goals/${id}`, data),
  delete: (id) => api.delete(`/goals/${id}`),
  addMilestone: (id, data) => api.post(`/goals/${id}/milestone`, data),
  completeMilestone: (id, data) => api.put(`/goals/${id}/milestone`, data),
};

export default api;
