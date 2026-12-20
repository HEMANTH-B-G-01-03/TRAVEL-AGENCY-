import { useResource } from './useResource';
import { routeApi } from '../services/routeApi';

export const useRoutes = (options) => useResource(routeApi, options);
