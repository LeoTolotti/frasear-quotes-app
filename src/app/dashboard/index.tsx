import { router } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function Dashboard() {
  const handleNext = () => {
    router.navigate('/');
  };
  return (
    <View style={styles.container}>
      <Text onPress={handleNext}>DASHBOARD</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'red',
    flex: 1,
    padding: 32,
    justifyContent: 'center',
  },
});
