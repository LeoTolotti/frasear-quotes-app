# 💬 Frasear

A mobile app for discovering and sharing quotes, built with **React Native**, **Expo** and **TypeScript**. Pick a theme, swipe through quote cards with gesture animations, and share them as text or as an image.

[![CI](https://github.com/LeoTolotti/frasear-quotes-app/actions/workflows/ci.yml/badge.svg)](https://github.com/LeoTolotti/frasear-quotes-app/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo_53-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Reanimated](https://img.shields.io/badge/Reanimated-6E44FF?style=flat-square)

## ✨ Features

- 🗂️ Themed collections: motivation, love and happiness
- 👆 Swipeable cards with spring and rotation animations (Reanimated + Gesture Handler)
- 🎨 Each card gets a gradient and font from a curated set
- ❤️ Save favorite quotes on the device (AsyncStorage) and browse them as their own theme
- 📤 Share a quote as text, or capture the card and share it as an image
- 📢 Interstitial ad example with Google Mobile Ads

## 🛠 Tech stack

| Area                 | Libraries                                 |
| -------------------- | ----------------------------------------- |
| Framework            | React Native 0.79, Expo 53, Expo Router 5 |
| Language             | TypeScript                                |
| Gestures & animation | React Native Gesture Handler, Reanimated  |
| UI                   | Expo Linear Gradient, Expo Font           |
| Sharing              | React Native View Shot, Expo Sharing      |

## 🧱 Project structure

```
src/
├─ app/
│  ├─ index.tsx          # Home: theme picker and favorites
│  ├─ quotes/[tema].tsx  # Swipe screen for a theme (or favorites)
│  └─ share/             # Share screen
├─ components/
│  ├─ SwiperCard/        # Gesture card: gradients, fonts, actions
│  ├─ Button/  ModalAd/
├─ hooks/useFavorites.ts # Favorites state persisted with AsyncStorage
├─ lib/                 # Favorites storage and random helpers
└─ data/quotes.json      # Quotes by theme
```

## 🚀 Getting started

```bash
git clone https://github.com/LeoTolotti/frasear-quotes-app.git
cd frasear-quotes-app
npm install
npx expo start
```

```bash
npm test          # unit and component tests
npm run lint      # ESLint (Expo config)
npm run typecheck
```

## 🧠 Technical decisions

- **Gestures and animations on the UI thread** with Reanimated and Gesture Handler, so swiping stays smooth.
- **Sharing as an image** by capturing the card with react-native-view-shot and handing the PNG to the system share sheet, with plain text as a fallback.
- **Favorites in AsyncStorage** behind a small hook (`useFavorites`), with defensive parsing in case the stored data is corrupted.
- **Random looks without repeats**: a tested helper picks a new gradient that is never the same as the previous one.

## ⚠️ Known limitations

- **Quotes are bundled in a JSON file**: 3 themes, about 100 quotes each, Portuguese only.
- **Favorites stay on the device**: no account or sync.
- **Gestures and image sharing are not covered by tests**; they need a device or an E2E tool such as Maestro.

## 🔮 Roadmap

- Load quotes from an API with more themes and languages
- E2E tests for swipe and share

## 📄 License

MIT. See [LICENSE](LICENSE).

---

Built by [Leonardo Tolotti](https://www.linkedin.com/in/leonardotolotti).
