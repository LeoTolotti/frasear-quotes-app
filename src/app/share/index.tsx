import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef } from 'react';
import {
  Alert,
  Dimensions,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

type Params = { frase: string; font: string; colors: string };

export default function ShareScreen() {
  const router = useRouter();
  const { frase, font, colors } = useLocalSearchParams<Params>();
  const colorsArray = JSON.parse(colors) as [string, string, ...string[]];
  const cardRef = useRef<View>(null);

  const shareText = async () => {
    try {
      await Share.share({ message: frase });
    } catch {
      Alert.alert('Não foi possível compartilhar a frase.');
    }
  };

  // Captures the card as a PNG and opens the system share sheet
  const shareImage = async () => {
    try {
      if (!(await Sharing.isAvailableAsync())) {
        return shareText();
      }
      const uri = await captureRef(cardRef, { format: 'png', quality: 1 });
      await Sharing.shareAsync(uri, { mimeType: 'image/png' });
    } catch {
      Alert.alert('Não foi possível gerar a imagem.');
    }
  };

  return (
    <View style={styles.container}>
      {/* collapsable={false} keeps the view in the native tree for capture */}
      <View ref={cardRef} collapsable={false} style={styles.capture}>
        <LinearGradient colors={colorsArray} style={styles.card}>
          <Text style={[styles.text, { fontFamily: font }]}>{frase}</Text>
        </LinearGradient>
      </View>

      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={shareImage}>
          <Text style={styles.buttonText}>Compartilhar imagem</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={shareText}>
          <Text style={styles.buttonText}>Texto</Text>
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
  capture: {
    alignSelf: 'center',
    borderRadius: 24,
    overflow: 'hidden',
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
    flexWrap: 'wrap',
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
