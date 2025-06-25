import React, { useEffect, useRef, useState } from 'react';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : 'ca-app-pub-7538421350494703/9592709519';

export function ModalAd() {
  const interstitialRef = useRef(
    InterstitialAd.createForAdRequest(adUnitId, {
      requestNonPersonalizedAdsOnly: true,
    }),
  );
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const interstitial = interstitialRef.current;

    const loadListener = interstitial.addAdEventListener(
      AdEventType.LOADED,
      () => {
        console.log('[AdMob] Interstitial ad loaded');
        setIsLoaded(true);
      },
    );

    const errorListener = interstitial.addAdEventListener(
      AdEventType.ERROR,
      (error) => {
        console.error('[AdMob] Error loading ad:', error);
      },
    );

    interstitial.load();

    return () => {
      loadListener();
      errorListener();
    };
  }, []);

  useEffect(() => {
    const interstitial = interstitialRef.current;

    if (isLoaded) {
      interstitial.show();
    }
  }, [isLoaded]);

  return null;
}
