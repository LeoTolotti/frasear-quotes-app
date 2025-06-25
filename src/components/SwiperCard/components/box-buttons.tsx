import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

type Props = {
  color: () => void;
  font: () => void;
};

export function BoxButtons({ color, font }: Props) {
  return (
    <View style={styles.buttonContainer}>
      <Pressable style={styles.button} onPress={color}>
        <Text style={styles.buttonText}>Mudar Cor</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={font}>
        <Text style={styles.buttonText}>Mudar Fonte</Text>
      </Pressable>
    </View>
  );
}
