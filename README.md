# ios-callapp-react-native

A small Expo + React Native project (with Expo Router & Nativewind) for building a call app UI and related screens.

This repository contains the app source under `app/` and reusable UI components under `components/`.

## Features

- Expo Router-based navigation
- Nativewind (Tailwind) for styling
- Example components for audio playback and sentiment graphs
- Telnyx/react-voice-commons-sdk included as a dependency for call functionality

## Prerequisites

- Node.js (LTS recommended)
- npm or Yarn
- Expo CLI (optional but useful): `npm install -g expo-cli`

## Install

From the project root:

```bash
npm install
# or
yarn install
```

## Available scripts

These scripts are defined in `package.json`:

- `npm run start` — Start Expo dev server
- `npm run ios` — Open app in iOS simulator (requires macOS / configured iOS tooling)
- `npm run android` — Open app in Android emulator or device
- `npm run web` — Run the app in a web browser
- `npm run prebuild` — Run Expo prebuild
- `npm run lint` — Run ESLint and Prettier checks
- `npm run format` — Auto-fix with ESLint and format with Prettier

Run (example):

```bash
npm run start
```

Then use the Expo Dev Tools to open on device/emulator or scan the QR code.

## Project layout

- `app/` — Main app entry and routes (uses Expo Router)
- `components/` — Reusable UI components (AudioPlayer, ChatBubbles, etc.)
- `assets/` — Images, fonts, and other static assets
- `public/` — Static public files for web builds
- `package.json`, `babel.config.js`, `tsconfig.json` — Project config

## Development notes

- This project uses TypeScript. Ensure your editor picks up `tsconfig.json`.
- Styling is handled with Nativewind (Tailwind for RN). See `tailwind.config.js`.
- If you add native modules, run `npm run prebuild` (or use `eas build` in a production workflow).

## Contributing

1. Fork the repo
2. Create a branch for your feature/fix
3. Open a PR with a clear description and testing steps

Please run the lint and format scripts before submitting:

```bash
npm run lint
npm run format
```

## License

This project is licensed under the MIT License — see `LICENSE` (or add one) for details.

## Contact

If you need help, open an issue or contact the maintainer.
