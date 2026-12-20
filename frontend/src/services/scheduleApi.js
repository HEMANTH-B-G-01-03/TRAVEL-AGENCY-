import api, { createResourceApi } from './apiClient';

const base = createResourceApi('/schedules');

export const scheduleApi = {
  ...base,
  search: async (params) => (await api.get('/schedules/search', { params })).data.data,
  seats: async (id) => (await api.get(`/schedules/${id}/seats`)).data.data,
};
