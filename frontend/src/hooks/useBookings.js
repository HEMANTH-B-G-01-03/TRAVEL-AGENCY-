import { useResource } from './useResource';
import { bookingApi } from '../services/bookingApi';

export const useBookings = (options) => useResource(bookingApi, options);
