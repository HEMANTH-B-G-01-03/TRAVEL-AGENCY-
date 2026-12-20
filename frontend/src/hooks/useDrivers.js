import { useResource } from './useResource';
import { driverApi } from '../services/driverApi';

export const useDrivers = (options) => useResource(driverApi, options);
