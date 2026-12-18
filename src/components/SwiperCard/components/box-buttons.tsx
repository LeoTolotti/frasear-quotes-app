import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

type Props = {
  onChangeColor: () => void;
  onChangeFont: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export function BoxButtons({
  onChangeColor,
  onChangeFont,
  isFavorite,
  onToggleFavorite,
}: Props) {
  return (
    <View style={styles.buttonContainer}>
      <Pressable
        style={styles.button}
        onPress={onChangeColor}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Mudar Cor</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={onToggleFavorite}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'
        }
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={20}
          color="#fff"
        />
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={onChangeFont}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Mudar Fonte</Text>
      </Pressable>
    </View>
  );
}
