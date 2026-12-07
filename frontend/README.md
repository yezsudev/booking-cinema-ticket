# Frontend — ciné. (cinema ticket booking)

React Native + Expo (SDK 58) + TypeScript 6 (strict), Expo Router.
UI implemented from Figma frame "Ciné • Đặt vé xem phim" (node `3:2`); icons and key art are exported from that file into `assets/figma/`. Data is mocked in `src/data/mock.ts` (no backend).

```bash
npm ci
npm run ios       # or: npm run android / npm run web
npm run typecheck && npm run lint && npm test
```

Structure: `src/app/` routes · `src/screens/` screens · `src/components/` UI pieces · `src/theme/` tokens and icons.
