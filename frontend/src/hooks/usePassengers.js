import { useResource } from './useResource';
import { passengerApi } from '../services/passengerApi';

export const usePassengers = (options) => useResource(passengerApi, options);
