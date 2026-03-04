# Copilot Instructions for nativeTutorial

These notes help AI agents work productively in this Expo Router app.

## Project shape
- Expo + React Native 0.81 + React 19, Expo Router v6, nativewind/tailwind present but unused so far. Entry is expo-router/entry with file-based routing.
- Routing map: stack root hides headers and registers `index` and `(tabs)` ([app/_layout.tsx](../app/_layout.tsx#L1-L9)); `index` immediately redirects to `/tabs/home` via `router.replace` ([app/tabs/index.tsx](../app/tabs/index.tsx#L1-L16)).
- Tabs group renders `home`, `search`, `profile` screens with headers off ([app/tabs/_layout.tsx](../app/tabs/_layout.tsx#L1-L22)). Additional tabs file placeholders exist (`save`, etc.).
- Extra routes: placeholder onboarding screen ([app/onboarding.tsx](../app/onboarding.tsx#L1-L11)); dynamic movie detail uses `useLocalSearchParams` to read `id` ([app/movies/[id].tsx](../app/movies/%5Bid%5D.tsx#L1-L11)).

## Conventions & patterns
- Navigation: prefer `useRouter` for redirects/push; name routes with Expo Router file conventions (e.g., `/movies/[id]`). Keep `headerShown: false` unless adding custom headers.
- Components: functional React components with minimal local state; defaults are centered `View` + `Text` placeholders. When expanding, keep TypeScript typings and avoid class components.
- Styling: currently inline styles or empty StyleSheet. If using nativewind, add `className` props and keep Tailwind tokens in `tailwind.config.js`. Stick to ASCII.
- Data: no API layer or global state yet. Introduce fetch/client modules under `app/` or `lib/` and centralize types if you add data.
- Assets: images live under `assets/images`; reference via `require`/`expo-image` as needed.

## Commands & workflows
- Install: `npm install`
- Run: `npx expo start` (or scripts `npm run android|ios|web`)
- Lint: `npm run lint`
- Reset starter template: `npm run reset-project` (moves sample to `app-example/` and clears `app/`)

## Tips for contributors/AI
- When adding screens, place them in `app/` to auto-register routes; update stacks/tabs if new groups are needed.
- Keep navigation cohesive: redirect landing logic in `index`, avoid duplicate stacks.
- For dynamic routes, use `useLocalSearchParams` and guard for missing params before rendering.
- Prefer minimal dependencies; leverage existing Expo libs (expo-image, expo-web-browser, etc.) already installed.
- If introducing theming or state, document quickly in this file to keep agents aligned.
