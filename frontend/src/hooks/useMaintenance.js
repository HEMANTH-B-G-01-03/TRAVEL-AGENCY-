import { useResource } from './useResource';
import { maintenanceApi } from '../services/maintenanceApi';

export const useMaintenance = (options) => useResource(maintenanceApi, options);
