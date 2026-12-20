import { useResource } from './useResource';
import { paymentApi } from '../services/paymentApi';

export const usePayments = (options) => useResource(paymentApi, options);
