import AsyncStorage from '@react-native-async-storage/async-storage';
import quotes from '@/data/quotes.json';
import {
  FAVORITES_KEY,
  loadFavorites,
  saveFavorites,
  toggleFavorite,
} from '@/lib/favorites';
import { pickIndex } from '@/lib/random';

describe('pickIndex', () => {
  it('stays within the list', () => {
    expect(pickIndex(5, null, () => 0)).toBe(0);
    expect(pickIndex(5, null, () => 0.999)).toBe(4);
  });

  it('never returns the excluded index', () => {
    for (let i = 0; i < 10; i++) {
      const value = i / 10;
      expect(pickIndex(3, 1, () => value)).not.toBe(1);
    }
  });

  it('handles one-item lists and rejects empty ones', () => {
    expect(pickIndex(1, 0)).toBe(0);
    expect(() => pickIndex(0)).toThrow();
  });
});

describe('favorites', () => {
  beforeEach(() => AsyncStorage.clear());

  it('adds and removes a quote', () => {
    const added = toggleFavorite([], 'Acredite no seu potencial.');
    expect(added).toEqual(['Acredite no seu potencial.']);
    expect(toggleFavorite(added, 'Acredite no seu potencial.')).toEqual([]);
  });

  it('persists favorites on the device', async () => {
    await saveFavorites(['a', 'b']);
    expect(await loadFavorites()).toEqual(['a', 'b']);
  });

  it('ignores corrupted storage', async () => {
    await AsyncStorage.setItem(FAVORITES_KEY, '{not json');
    expect(await loadFavorites()).toEqual([]);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify({ a: 1 }));
    expect(await loadFavorites()).toEqual([]);
  });
});

describe('quotes data', () => {
  it('has non-empty, unique quotes in every theme', () => {
    Object.values(quotes).forEach((list: string[]) => {
      expect(list.length).toBeGreaterThan(0);
      expect(new Set(list).size).toBe(list.length);
      list.forEach((quote) => expect(quote.trim()).not.toBe(''));
    });
  });
});
