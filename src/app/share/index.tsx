// app/share.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Share,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ShareScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorsArray = JSON.parse(params.colors as string);

  const handleShare = async () => {
    try {
      await Share.share({
        message: params.frase as string,
      });
    } catch (error) {
      console.error('Erro ao compartilhar:', error);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={colorsArray} style={styles.card}>
        <Text style={[styles.text, { fontFamily: params.font as string }]}>
          {params.frase}
        </Text>
      </LinearGradient>

      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={handleShare}>
          <Text style={styles.buttonText}>Compartilhar</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Voltar</Text>
        </Pressable>
      </View>
    </View>
  );
}

export const SCREEN_WIDTH = Dimensions.get('window').width - 60;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    width: SCREEN_WIDTH * 0.9,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,

    height: SCREEN_WIDTH * (16 / 9),
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 42,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 48,
    width: '100%',
    padding: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 32,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#333',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
