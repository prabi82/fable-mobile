# Production Conversion — Prototype to Expo (React Native)

When asked for production scope, migrate the approved `app.html` prototype into
Expo / React Native.

## Stack

- **Expo SDK:** Start on the current stable SDK — see the version table at
  [Expo SDK reference](https://docs.expo.dev/versions/latest/). As of late 2026,
  SDK 58 ships React Native 0.88 and React 19.3; upgrade with
  `npx expo install expo@latest` plus `npx expo install --fix` (release notes per
  version: [SDK changelog index](https://expo.dev/changelog)).
- **New Architecture:** SDK 55 and later always run the New Architecture; it cannot
  be disabled ([Expo New Architecture guide](https://docs.expo.dev/guides/new-architecture/)).
  Audit third-party native modules for New Architecture support before upgrading from
  SDK 54 or earlier.
- **expo-router** for file-based navigation (prefer system-shaped navigation primitives
  such as `Stack` and native tabs where they match the rolled nav pattern).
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

### 7. Store targets and compliance

Each Expo SDK pins Android `compileSdkVersion` / `targetSdkVersion` and minimum iOS
— see the support table in [Expo SDK reference](https://docs.expo.dev/versions/latest/).
Match or exceed [Google Play target API level requirements](https://support.google.com/googleplay/android-developer/answer/11926878)
for submission dates (phone apps: API 36 for new apps and updates from 31 Aug 2026).
Override deliberately with `expo-build-properties` only when you know why.

**Apple App Store**

- Ship a valid app-level `PrivacyInfo.xcprivacy` (data collected + Required Reason APIs).
  Listed third-party SDKs must include their own manifests in the SDK version you embed
  ([third-party SDK requirements](https://developer.apple.com/support/third-party-SDK-requirements/)).
- If the app shares personal data with third parties — including third-party AI — disclose
  where and obtain explicit permission before doing so (App Review Guideline 5.1.2(i),
  [Nov 2025 guidelines update](https://developer.apple.com/news/?id=ey6d8onl)).
- Custom native SDKs: follow [Adding a privacy manifest](https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk).

**Google Play**

- Complete the Data safety section in Play Console so it matches runtime collection
  and the privacy policy ([User data policy](https://support.google.com/googleplay/android-developer/answer/10144311)).
- By **15 Feb 2027**, meet [Google Play Product Requirements](https://support.google.com/googleplay/android-developer/answer/18852573)
  announced [9 Dec 2026](https://support.google.com/googleplay/android-developer/answer/19029379):
  - **Memory:** on phones and tablets, keep daily P90 memory usage (anonymous RSS + swap) and
    bitmap memory below the documented thresholds; review the **Memory** section in
    [Android vitals](https://support.google.com/googleplay/android-developer/answer/18852573)
    after release.
  - **DEX:** if an uploaded bundle has **>10 MB** of DEX code (**>50 MB** for games), achieve at
    least **25%** coverage across optimization, shrinking, and obfuscation on all form factors
    (e.g. R8); check DEX size and optimization in Play Console **App bundle explorer**.
  - **Enforcement (from 15 Feb 2027):** non-compliance may trigger reduced visibility, update
    limits, or paused new installs ([deadlines table](https://support.google.com/googleplay/android-developer/table/12921780?hl=en)).
- Store listings must not enable dishonest behavior; [Deceptive Behavior](https://support.google.com/googleplay/android-developer/answer/17006354)
  now explicitly lists **government seals** among prohibited generated or facilitated items
  ([Dec 2026 clarification](https://support.google.com/googleplay/android-developer/answer/19029379)).

**iOS 27+ / Liquid Glass builds**

- SDK 58+ targets the iOS 27 SDK (UIKit scene lifecycle, resizable iPhone windows). If
  you customize `AppDelegate` or orientation locks, read the [SDK 58 iOS 27 notes](https://expo.dev/changelog/sdk-58)
  and scene lifecycle migration guide before release.
- Prefer system navigation (`expo-router` native tabs / stack, or Expo UI navigation
  components) so tab bars and toolbars pick up Liquid Glass; remove redundant custom
  chrome backgrounds that fight the system material.

### 8. Verify production build

- [ ] `npx expo prebuild && npx expo run:ios / run:android` clean (or EAS build) on
      current Xcode / Android SDK versions pinned by your Expo SDK
- [ ] Tab-through equivalent: full journey on device/simulator
- [ ] Push notification opens the designed landing via deep link
- [ ] Dynamic Type / font scale +30% survives
- [ ] Dark mode (if rolled) verified on device
- [ ] iOS: verify with Reduce Transparency and Increase Contrast enabled (Liquid Glass
      / materials must stay legible)
- [ ] Offline flow (if pack demands) tested in airplane mode
- [ ] Privacy manifest validates in Xcode; Play Data safety and App privacy labels
      match actual SDK/data behavior
- [ ] Android release: R8 minification enabled for store builds via `expo-build-properties`
      (`android.enableMinifyInReleaseBuilds`; use `enableShrinkResourcesInReleaseBuilds` only
      together with minify) — [Build properties](https://docs.expo.dev/versions/latest/sdk/build-properties/)
- [ ] After a Play release: DEX optimization in **App bundle explorer**; memory P90 under
      **Android vitals → Memory** within Product Requirements thresholds
      ([guidance](https://support.google.com/googleplay/android-developer/answer/18852573))
- [ ] Phase 6 verification re-run on device

## Do not migrate blindly

- Replace tap-through stack JS with real navigation state
- Lists → FlashList/FlatList with proper keys (prototype's static HTML won't scale)
- Images → expo-image with caching; fake data → typed fixtures module
- Re-time animations on device — browser timing lies about native feel
