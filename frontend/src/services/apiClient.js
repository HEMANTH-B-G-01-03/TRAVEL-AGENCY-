import axios from 'axios';
import { storage } from '../utils/storage';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 15000 });

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (err) => {
    const status = err.response?.status;
    const data = err.response?.data;

    if (status === 401 && storage.getToken()) {
      storage.clear();
      if (!window.location.pathname.startsWith('/login')) window.location.assign('/login');
    }

    const details = Array.isArray(data?.errors) ? data.errors.join(', ') : '';
    let message = err.message;
    if (data?.message) message = details ? `${data.message}: ${details}` : data.message;
    else if (err.message === 'Network Error') message = 'Cannot reach the server. Check that the API is running.';

    const error = new Error(message);
    error.status = status;
    return Promise.reject(error);
  }
);

export const createResourceApi = (basePath) => ({
  list: async (params) => {
    const { data } = await api.get(basePath, { params });
    return { items: data.data, meta: data.meta };
  },
  get: async (id) => (await api.get(`${basePath}/${id}`)).data.data,
  create: async (payload) => (await api.post(basePath, payload)).data.data,
  update: async (id, payload) => (await api.put(`${basePath}/${id}`, payload)).data.data,
  remove: async (id) => (await api.delete(`${basePath}/${id}`)).data,
});

export default api;
