import { useCallback, useEffect, useState } from 'react';
import { useDebounce } from './useDebounce';
import { usePagination } from './usePagination';

export function useResource(api, { pageSize = 10, filters = {} } = {}) {
  const { page, limit, setPage } = usePagination(1, pageSize);
  const [search, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const filterKey = JSON.stringify(filters);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.list({
        page,
        limit,
        search: debouncedSearch || undefined,
        ...JSON.parse(filterKey),
      });
      setItems(res.items);
      setMeta(res.meta);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [api, page, limit, debouncedSearch, filterKey]);

  useEffect(() => {
    load();
  }, [load]);

  const setSearch = (value) => {
    setSearchValue(value);
    setPage(1);
  };

  const remove = async (id) => {
    await api.remove(id);
    if (items.length === 1 && page > 1) setPage(page - 1);
    else await load();
  };

  return { items, meta, loading, error, search, setSearch, page, setPage, remove, refresh: load };
}
