import api from './apiClient';

export const authApi = {
  login: async (credentials) => (await api.post('/auth/login', credentials)).data.data,
  register: async (payload) => (await api.post('/auth/register', payload)).data.data,
  me: async () => (await api.get('/auth/me')).data.data,
};
