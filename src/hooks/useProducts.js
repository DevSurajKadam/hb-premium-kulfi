import { useCallback, useEffect, useState } from 'react';
import { getVisibleProducts } from '../utils/products.js';

const PRODUCTS_URL = `${import.meta.env.BASE_URL}data/products.json`;

/** Loads products.json and returns published products sorted by displayOrder. */
export function useProducts() {
  const [state, setState] = useState({ status: 'loading', products: [], error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, status: 'loading', error: null }));
    // `no-cache` revalidates with the server so newly pushed flavours appear promptly.
    fetch(PRODUCTS_URL, { cache: 'no-cache', signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setState({ status: 'ready', products: getVisibleProducts(data), error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        console.error('[HB] Could not load products.json:', error);
        setState({ status: 'error', products: [], error });
      });
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
