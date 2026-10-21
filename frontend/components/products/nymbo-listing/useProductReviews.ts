'use client';

import { useState, useEffect, useCallback } from 'react';
import { ProductReviewsResponse } from '@/types/nymbo-listing';

export function useProductReviews(productId: string = 'nymbo') {
  const [data, setData] = useState<ProductReviewsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fetchPage = useCallback((targetPage: number) => {
    setPage(targetPage);
  }, []);

  const refetch = useCallback(() => {
    setRefreshTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(
          `/api/products/${encodeURIComponent(productId)}/reviews?page=${page}&limit=5`
        );
        if (!res.ok) {
          throw new Error('Failed to load reviews');
        }
        const json: ProductReviewsResponse = await res.json();
        if (!isCancelled) {
          setData(json);
        }
      } catch (err: unknown) {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isCancelled = true;
    };
  }, [productId, page, refreshTrigger]);

  return {
    data,
    isLoading,
    error,
    page,
    setPage: fetchPage,
    refetch,
  };
}
