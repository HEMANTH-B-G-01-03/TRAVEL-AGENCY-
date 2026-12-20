import api from './apiClient';

export const statsApi = {
  dashboard: async () => (await api.get('/stats/dashboard')).data.data,
};
