import { useCallback, useEffect, useState } from 'react';
import { loadFavorites, saveFavorites, toggleFavorite } from '@/lib/favorites';

/** Favorite quotes, persisted on the device with AsyncStorage. */
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    loadFavorites().then((stored) => {
      if (active) {
        setFavorites(stored);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggle = useCallback((quote: string) => {
    setFavorites((current) => {
      const next = toggleFavorite(current, quote);
      saveFavorites(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (quote: string) => favorites.includes(quote),
    [favorites],
  );

  return { favorites, loaded, toggle, isFavorite };
}
