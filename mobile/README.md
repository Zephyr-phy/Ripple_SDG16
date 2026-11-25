# Ripple Expo demo

Native React Native / Expo Router concept app using Expo SDK 58. All tasks are illustrative, stored locally, and are not verified opportunities. No account, API key, external form submission, or real-world outcome is provided.

## Run on Windows

Install Node.js 20 or newer. In PowerShell:

```powershell
cd RippleApp
npm install
npx expo start --clear
```

Scan the Metro QR with Expo Go on Android, or with the Camera app on iPhone/iPad. The computer and device normally need the same Wi-Fi network. If LAN discovery fails, run `npx expo login` and `npx expo start --tunnel`; use the same Expo account in Expo Go if prompted. This Expo account is for the development connection, not a Ripple account. The installed Expo Go must include SDK 58. Tunnel QR codes are temporary and require the CLI to keep running.

## Demo flow

Welcome → choose causes → weekly budget → guest profile → Today → Explore → task steps → self-report with confirmation → Impact → You. Data is persisted with AsyncStorage. Reset from You.

The original website archive is kept separately under `../Web/`. The nine original sample task ideas were transcribed from its `js/site.js`; three short tasks were added. The separately named seed and design-token files mentioned by the one-shot prompt were not in the provided folder.

## Backlog

P1: richer settings, feedback, goals, activity deletion, improved illustrations and responsive tablet layout. P2: verified organisations and outcomes, cloud sync, AI recommendations, payments and social features all require a separately designed backend and review process.
