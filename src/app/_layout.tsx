import { Stack, SplashScreen } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';

export default function Layout() {
  const [fontsLoaded] = useFonts({
    BebasNeue: require('../../assets/fonts/BebasNeue-Regular.ttf'),
    Lobster: require('../../assets/fonts/Lobster-Regular.ttf'),
    Merriweather: require('../../assets/fonts/Merriweather.ttf'),
    Montserrat: require('../../assets/fonts/Montserrat.ttf'),
    OpenSans: require('../../assets/fonts/OpenSans.ttf'),
    Pacifico: require('../../assets/fonts/Pacifico-Regular.ttf'),
    PlayfairDisplay: require('../../assets/fonts/PlayfairDisplay-Italic.ttf'),
    Poppins: require('../../assets/fonts/Poppins-Medium.ttf'),
    Raleway: require('../../assets/fonts/Raleway.ttf'),
    Roboto: require('../../assets/fonts/Roboto.ttf'),
  });

  // Evita esconder a splash screen antes das fontes carregarem
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // Enquanto as fontes não carregam, manter splash
  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
