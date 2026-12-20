import { useResource } from './useResource';
import { scheduleApi } from '../services/scheduleApi';

export const useSchedules = (options) => useResource(scheduleApi, options);
