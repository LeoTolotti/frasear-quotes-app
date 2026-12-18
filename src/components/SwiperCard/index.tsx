import { useCallback, useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import { pickIndex } from '@/lib/random';
import { BoxButtons } from './components/box-buttons';
import { fonts } from './components/fonts';
import { gradients } from './components/gradients';
import { SCREEN_WIDTH, styles } from './styles';

const CARD_HEIGHT = SCREEN_WIDTH * (16 / 9);
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.15;
const SPRING = { damping: 15, stiffness: 200, mass: 0.5 };

type Props = {
  frase: string;
  /** Swipe left: next quote */
  onSwipeLeft?: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export function SwiperCard({
  frase,
  onSwipeLeft,
  isFavorite,
  onToggleFavorite,
}: Props) {
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(0);
  const gradientIndex = useRef<number | null>(null);
  const [colors, setColors] = useState<(typeof gradients)[number]>(
    gradients[0],
  );
  const [fontIndex, setFontIndex] = useState(0);

  const randomGradient = useCallback(() => {
    gradientIndex.current = pickIndex(gradients.length, gradientIndex.current);
    setColors(gradients[gradientIndex.current]);
  }, []);

  // New quote: new look, card back in place
  useEffect(() => {
    randomGradient();
    setFontIndex(pickIndex(fonts.length));
    opacity.value = withTiming(1, { duration: 300 });
    translateX.value = 0;
    rotate.value = 0;
  }, [frase, randomGradient, opacity, translateX, rotate]);

  // Coming back from the share screen: bring the card back
  useFocusEffect(
    useCallback(() => {
      translateX.value = withTiming(0);
      rotate.value = withTiming(0);
      opacity.value = withTiming(1, { duration: 300 });
    }, [translateX, rotate, opacity]),
  );

  // Swipe right: open the share screen with the current look
  const openShare = () => {
    router.push({
      pathname: '/share',
      params: {
        frase,
        font: fonts[fontIndex],
        colors: JSON.stringify(colors),
      },
    });
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      rotate.value = event.translationX / 20;
    })
    .onEnd(() => {
      if (translateX.value < -SWIPE_THRESHOLD) {
        translateX.value = withSpring(-SCREEN_WIDTH, SPRING, () => {
          if (onSwipeLeft) runOnJS(onSwipeLeft)();
        });
      } else if (translateX.value > SWIPE_THRESHOLD) {
        translateX.value = withSpring(SCREEN_WIDTH, SPRING, () => {
          runOnJS(openShare)();
        });
      } else {
        translateX.value = withSpring(0, SPRING);
        rotate.value = withSpring(0, SPRING);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  const changeFont = () => {
    translateX.value = withSpring(0, SPRING);
    rotate.value = withSpring(0, SPRING);
    setFontIndex((prev) => (prev + 1) % fonts.length);
  };

  return (
    <>
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[styles.card, { height: CARD_HEIGHT }, animatedStyle]}
        >
          <LinearGradient
            colors={colors}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={[styles.text, { fontFamily: fonts[fontIndex] }]}>
              {frase}
            </Text>
          </LinearGradient>
        </Animated.View>
      </GestureDetector>
      <BoxButtons
        onChangeColor={randomGradient}
        onChangeFont={changeFont}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  );
}
