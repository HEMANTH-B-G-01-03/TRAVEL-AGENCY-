import { useResource } from './useResource';
import { stopApi } from '../services/stopApi';

export const useStops = (options) => useResource(stopApi, options);
