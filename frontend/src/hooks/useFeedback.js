import { useResource } from './useResource';
import { feedbackApi } from '../services/feedbackApi';

export const useFeedback = (options) => useResource(feedbackApi, options);
