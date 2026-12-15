# Hub & Tools — Project Guide

## Tech Stack
- **Runtime:** React Native + Expo (New Architecture enabled: Fabric, Turbo Modules, JSI)
- **Language:** TypeScript (`strict: true`)
- **Navigation:** React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Animations:** `react-native-reanimated` + `react-native-gesture-handler`
- **WebView:** `react-native-webview`

## Architecture (FSD + Atomic Design)
- `src/app/` (`@app/*`): `App.tsx`, Redux store (`store/`), providers (`providers/`), navigation stack (`navigation/`).
- `src/screens/` (`@screens/*`): Application screens (`MainScreen`, `WebViewScreen`).
- `src/widgets/` (`@widgets/*`): Composite self-contained UI blocks.
- `src/features/` (`@features/*`): User actions and interactive features.
- `src/entities/` (`@entities/*`): Business entities (models, slices, UI items).
- `src/shared/` (`@shared/*`): Reusable infrastructure (`api/`, `config/`, `constants/colors.ts`, `lib/`, `ui/{atoms,molecules,organisms,templates}`).
  - Atomic Design: atom must not import another atom; needing an atom → molecule; needing a molecule → organism.

## Key Commands
- `npm run start` — start Expo dev server
- `npm run android` / `npm run ios` — run on Android / iOS
- `npm run typecheck` — run TypeScript compiler check (`tsc --noEmit`)
- `npm run lint` — run ESLint across `src/`
- `npm run format` — format code with Prettier (including import sorting)

## Non-Negotiable Rules
See `.cursor/rules/` for detailed guidelines:
1. Strict top-down FSD imports and slice Public API (`index.ts`).
2. `ComponentName/index.tsx` + `ComponentName/styles.ts` (`useStyles`), no inline styles, single static palette via `COLORS` (`@shared/constants/colors`). Before using a color, check `colors.ts` and add the missing token there. No hex, `rgb`/`rgba`, or named colors outside that file. No runtime theme switching.
3. Typed Redux hooks (`useAppDispatch`, `useAppSelector`) from `@shared/lib/redux`.
4. Prettier formatting (`singleQuote`, `trailingComma: 'all'`, `arrowParens: 'avoid'`, `bracketSpacing: false`, `bracketSameLine: true`, max 120 chars) and grouped import sorting. Identifiers and object keys spell numbers as words (`oneWin`, not `'1win'`) so access stays `object.key`.
5. Ternaries only single-level (`a ? b : c`); nested/chained ternaries → `if` / `else if`.
