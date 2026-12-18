import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Button from '@/components/Button';
import quotes from '@/data/quotes.json';

export default function Index() {
  const categorias = Object.keys(quotes); // ['motivacional', 'amor', 'felicidade']

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frasear</Text>
      <Text style={styles.subtitle}>Escolha um tema:</Text>

      {categorias.map((categoria) => (
        <Button
          key={categoria}
          title={categoria.charAt(0).toUpperCase() + categoria.slice(1)}
          onPress={() => router.push(`/quotes/${categoria}`)}
        />
      ))}
      <Button
        title="Favoritos"
        onPress={() => router.push('/quotes/favoritos')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    marginVertical: 16,
    fontSize: 18,
  },
});
