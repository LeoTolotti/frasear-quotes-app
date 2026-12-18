import AsyncStorage from '@react-native-async-storage/async-storage';

export const FAVORITES_KEY = 'frasear:favorites';

/** Adds the quote, or removes it if it is already a favorite. */
export function toggleFavorite(favorites: string[], quote: string): string[] {
  return favorites.includes(quote)
    ? favorites.filter((item) => item !== quote)
    : [...favorites, quote];
}

export async function loadFavorites(): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites: string[]) {
  return AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}
