# Bounce Back - Phase 1 (static screens)

## Setup (needs Node.js LTS and internet)
Run these in the folder where you keep projects:

    npx create-expo-app@latest bounce-back --template blank
    cd bounce-back

Copy `App.js` and the `src` folder from this zip into that project (replace App.js). Then:

    npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context expo-font expo-status-bar @expo/vector-icons @expo-google-fonts/poppins @expo-google-fonts/inter
    npx expo start

Scan the QR code with Expo Go on your phone. `expo install` picks versions that match your Expo SDK.
If Expo Go reports an SDK mismatch, update Expo Go.

## Folder guide
| Folder | Contents |
|---|---|
| src/theme | colors, fonts, spacing |
| src/constants | route names, miss reasons, preview switch |
| src/data | mockData.js (sample rows), repository.js (data access) |
| src/hooks | useAsyncData (loading and error handling) |
| src/components | reusable UI |
| src/screens | one file per screen |
| src/navigation | stack and tabs |

## Common changes
- Colors: edit `palette` in `src/theme/colors.js`.
- Fonts: edit `src/theme/typography.js` and the imports in `App.js`.
- See loading / empty / error screens: set `PREVIEW_STATE` in `src/constants/app.js`.

## What works in Phase 1
Tabs and screen-to-screen navigation, typing in the form, selecting a reason or challenge length.
Check-in, Tiny version, Start challenge, Save, Delete and Share do not store or send anything yet
(look for TODO comments).

## Connecting SQLite later
1. Add `src/data/database.js` with the tables.
2. Replace the functions in `repository.js` with queries returning the same field names.
3. Add write functions there and call them from the TODO handlers.
4. Reload lists when a screen regains focus (`useFocusEffect` with `reload`).
