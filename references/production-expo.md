# Production Conversion — Prototype to Expo (React Native)

When asked for production scope, migrate the approved `app.html` prototype into
Expo / React Native.

## Stack

- Expo (latest SDK) + expo-router for file-based navigation
- NativeWind or StyleSheet with a tokens module mirroring the prototype's custom
  properties
- Auth: expo-auth-session / provider SDK; expo-local-authentication for biometric
  roll; never hand-rolled password storage (use SecureStore)
- Push: expo-notifications wired to the designed notification + landing deep link
- Offline (when the pack demands it): TanStack Query with persistence, or WatermelonDB
  for heavy field apps

## Migration steps

### 1. Tokens

Prototype `:root` block → `src/theme/tokens.ts`. Keep names. Light/dark objects if
colorMode rolled 2/3.

```ts
export const tokens = {
  light: { surface0: '...', tint: '...', /* mirror prototype */ },
  dark: { /* ... */ },
  radiusCard: 12, touchMin: 44,
};
```

### 2. Navigation structure (expo-router)

Map the rolled nav pattern:

```
app/
  (onboarding)/         — onboarding archetype screens
  (auth)/sign-in.tsx    — auth pattern
  (tabs)/_layout.tsx    — bottom tabs per roll (labels ON)
  (tabs)/index.tsx      — home archetype
  (tabs)/{module}.tsx
  {entity}/[id].tsx     — detail pattern
```

Tabs+center-action roll: custom tabBar with the raised action button.
Sheet-hub roll: @gorhom/bottom-sheet as the persistent surface.

### 3. Component ports

| Prototype | RN component |
|-----------|--------------|
| .cell variants | `components/Cell.tsx` (treatment prop from roll) |
| .btn + loading | `components/Button.tsx` |
| OTP input | `components/OtpInput.tsx` (one-time-code textContentType) |
| Sheet | @gorhom/bottom-sheet |
| Toast | `components/Toast.tsx` on aria-live equivalent (accessibilityLiveRegion) |
| Skeleton | moti/skeleton or custom shimmer (reduced-motion aware) |
| Collapsing header | Animated header on scroll offset |

### 4. Motion

Personality → react-native-reanimated springs/timing configs in one
`src/theme/motion.ts`. Respect `useReducedMotion()` from reanimated. Haptic
annotations → expo-haptics calls at the annotated intents.

### 5. States in production

| State | Primitive |
|-------|-----------|
| Loading | Suspense/skeleton components (geometry preserved) |
| Error | error boundaries per route + inline retry |
| Empty | designed empty components |
| Success | haptic + toast/checkmark moment |
| Offline | query persistence + sync-state badge (pack-dependent) |

### 6. Platform posture in code

- iOS-first: SF Symbols via expo-symbols, iOS-style headers
- Android-first: Material ripples, system back handling verified
- Both: safe areas via react-native-safe-area-context everywhere

### 7. Verify production build

- [ ] `npx expo prebuild && npx expo run:ios / run:android` clean (or EAS build)
- [ ] Tab-through equivalent: full journey on device/simulator
- [ ] Push notification opens the designed landing via deep link
- [ ] Dynamic Type / font scale +30% survives
- [ ] Dark mode (if rolled) verified on device
- [ ] Offline flow (if pack demands) tested in airplane mode
- [ ] Phase 6 verification re-run on device

## Do not migrate blindly

- Replace tap-through stack JS with real navigation state
- Lists → FlashList/FlatList with proper keys (prototype's static HTML won't scale)
- Images → expo-image with caching; fake data → typed fixtures module
- Re-time animations on device — browser timing lies about native feel
