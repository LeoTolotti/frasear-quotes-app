import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet, Alert, Pressable } from 'react-native';
import quotes from '@/data/quotes.json';
import { SwiperCard } from '@/components/SwiperCard';
import { useState } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TemaFrases() {
  const { tema } = useLocalSearchParams<{ tema: string }>();
  const frases = quotes[tema as keyof typeof quotes];

  const [index, setIndex] = useState(0);

  if (!frases || frases.length === 0) {
    return (
      <View style={styles.container}>
        <Text>Tema não encontrado.</Text>
      </View>
    );
  }

  const handleSwipeLeft = () => {
    setIndex((prev) => (prev + 1) % frases.length); // Volta ao início
  };

  const handleSwipeRight = () => {
    Alert.alert('Compartilhar', frases[index]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.boxButton}>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </Pressable>
      </View>

      <SwiperCard
        key={index}
        frase={frases[index]}
        onSwipeLeft={handleSwipeLeft}
        onSwipeRight={handleSwipeRight}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxButton: {
    justifyContent: 'center',
    width: '100%',
  },
  button: {},
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
