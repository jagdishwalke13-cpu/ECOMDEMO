import { useState, useEffect } from 'react';

// In-memory cache map
const swrCache = new Map<string, any>();

interface SWRResponse<T> {
  data: T | null;
  error: Error | null;
  isValidating: boolean;
  mutate: (newData?: T) => Promise<void>;
}

/**
 * Custom hook implementing lightweight, lightning-fast SWR caching.
 * Resolves cache instantly (stale state) then queries updated content in background.
 */
export function useSWR<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: { initialData?: T; ttlMs?: number } = {}
): SWRResponse<T> {
  const [data, setData] = useState<T | null>(() => {
    if (swrCache.has(key)) {
      return swrCache.get(key).data;
    }
    return options.initialData || null;
  });
  const [error, setError] = useState<Error | null>(null);
  const [isValidating, setIsValidating] = useState(true);

  const revalidate = async (isMutating?: T) => {
    setIsValidating(true);
    try {
      if (isMutating !== undefined) {
        setData(isMutating);
        swrCache.set(key, { data: isMutating, timestamp: Date.now() });
      } else {
        const freshData = await fetcher();
        setData(freshData);
        swrCache.set(key, { data: freshData, timestamp: Date.now() });
      }
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsValidating(false);
    }
  };

  useEffect(() => {
    const cached = swrCache.get(key);
    
    // If not cached, or cache has expired/needs revalidation
    if (!cached) {
      revalidate();
    } else {
      // Instantly serve stale cache
      setData(cached.data);
      
      // Determine if stale threshold met (default default 15s to revalidate in background)
      const isStale = Date.now() - cached.timestamp > (options.ttlMs || 15000);
      if (isStale) {
        revalidate();
      } else {
        setIsValidating(false);
      }
    }
  }, [key]);

  const mutate = async (newData?: T) => {
    await revalidate(newData);
  };

  return { data, error, isValidating, mutate };
}
export default useSWR;
