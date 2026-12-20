import api, { createResourceApi } from './apiClient';

const base = createResourceApi('/bookings');

export const bookingApi = {
  ...base,
  mine: async (params) => {
    const { data } = await api.get('/bookings/mine', { params });
    return { items: data.data, meta: data.meta };
  },
  cancel: async (id) => (await api.patch(`/bookings/${id}/cancel`)).data.data,
};
