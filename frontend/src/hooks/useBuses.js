import { useResource } from './useResource';
import { busApi } from '../services/busApi';

export const useBuses = (options) => useResource(busApi, options);
