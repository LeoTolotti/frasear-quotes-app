import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SwiperCard } from '@/components/SwiperCard';
import quotes from '@/data/quotes.json';
import { useFavorites } from '@/hooks/useFavorites';

export const FAVORITES_THEME = 'favoritos';

export default function TemaFrases() {
  const { tema } = useLocalSearchParams<{ tema: string }>();
  const { favorites, loaded, toggle, isFavorite } = useFavorites();
  const [index, setIndex] = useState(0);

  const isFavoritesTheme = tema === FAVORITES_THEME;
  const frases: string[] = isFavoritesTheme
    ? favorites
    : (quotes[tema as keyof typeof quotes] ?? []);

  if (isFavoritesTheme && !loaded) return null;

  if (frases.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>
          {isFavoritesTheme
            ? 'Você ainda não salvou nenhuma frase. Toque no coração para salvar.'
            : 'Tema não encontrado.'}
        </Text>
        <Pressable onPress={() => router.back()} accessibilityRole="button">
          <Text style={styles.link}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  // Removing a favorite can shrink the list under the current position
  const current = frases[index % frases.length];

  return (
    <View style={styles.container}>
      <View style={styles.boxButton}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </Pressable>
      </View>

      <SwiperCard
        key={index}
        frase={current}
        onSwipeLeft={() => setIndex((prev) => (prev + 1) % frases.length)}
        isFavorite={isFavorite(current)}
        onToggleFavorite={() => toggle(current)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  boxButton: {
    justifyContent: 'center',
    width: '100%',
  },
  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 16,
  },
  link: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
