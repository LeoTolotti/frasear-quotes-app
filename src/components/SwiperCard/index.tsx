import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import ViewShot, { captureRef } from 'react-native-view-shot';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from './components/gradients';
import { fonts } from './components/fonts';
import { SCREEN_WIDTH, styles } from './styles';
import { BoxButtons } from './components/box-buttons';
import { router } from 'expo-router';

import { Share } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

const CARD_HEIGHT = SCREEN_WIDTH * (16 / 9);
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.15;

type Props = {
  frase: string;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
};

export function SwiperCard({ frase, onSwipeLeft, onSwipeRight }: Props) {
  const cardRef = useRef(null);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(0);
  const [colors, setColors] = useState<(typeof gradients)[number]>(
    gradients[0],
  );
  const [fontIndex, setFontIndex] = useState(0);
  const lastIndex = useRef<number | null>(null);

  const springConfig = {
    damping: 15,
    stiffness: 200,
    mass: 0.5,
  };

  useEffect(() => {
    let newGradientIndex: number;
    do {
      newGradientIndex = Math.floor(Math.random() * gradients.length);
    } while (newGradientIndex === lastIndex.current);

    lastIndex.current = newGradientIndex;
    setColors(gradients[newGradientIndex]);

    const newFontIndex = Math.floor(Math.random() * fonts.length);
    setFontIndex(newFontIndex);

    opacity.value = withTiming(1, { duration: 300 });
    translateX.value = 0;
    rotate.value = 0;
  }, [frase]);
  useFocusEffect(
    useCallback(() => {
      translateX.value = withTiming(0);
      rotate.value = withTiming(0);
      opacity.value = withTiming(1, { duration: 300 });
    }, []),
  );

  const handleSwipeRight = () => {
    runOnJS(() => {
      router.push({
        pathname: '/share',
        params: {
          frase,
          font: fonts[fontIndex],
          colors: JSON.stringify(colors),
        },
      });
    })();
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      rotate.value = event.translationX / 20;
    })
    .onEnd(() => {
      if (translateX.value < -SWIPE_THRESHOLD) {
        translateX.value = withSpring(-SCREEN_WIDTH, springConfig, () => {
          if (onSwipeLeft) runOnJS(onSwipeLeft)();
        });
      } else if (translateX.value > SWIPE_THRESHOLD) {
        translateX.value = withSpring(SCREEN_WIDTH, springConfig, () => {
          if (onSwipeRight) runOnJS(handleSwipeRight)();
        });
      } else {
        translateX.value = withSpring(0, springConfig);
        rotate.value = withSpring(0, springConfig);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  const changeColor = () => {
    const random = gradients[Math.floor(Math.random() * gradients.length)];
    setColors(random);
  };
  const changeFont = () => {
    translateX.value = withSpring(0, springConfig);
    rotate.value = withSpring(0, springConfig);
    setFontIndex((prev) => (prev + 1) % fonts.length);
  };

  return (
    <>
      <ViewShot
        ref={cardRef}
        options={{ format: 'png', quality: 1.0 }}
        style={{ alignSelf: 'center' }}
      >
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
      </ViewShot>
      <BoxButtons color={changeColor} font={changeFont} />
    </>
  );
}
