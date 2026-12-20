import { useCallback, useState } from 'react';

export const usePagination = (initialPage = 1, initialLimit = 10) => {
  const [page, setPageState] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const setPage = useCallback((next) => setPageState(Math.max(1, next)), []);
  const reset = useCallback(() => setPageState(1), []);

  return { page, limit, setPage, setLimit, reset };
};
