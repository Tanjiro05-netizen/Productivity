# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## SEIUN Mobile App (artifacts/seiun)

Neuroscience-native, ADHD-first productivity mobile app built with Expo (React Native).

### Design System
- Dark obsidian theme (#141418 base), gold (#C8A96E) accent
- Fonts: DM Sans (body), JetBrains Mono (data), Shippori Mincho (headers/branding)
- No red anywhere, no "Overdue" labels - compassionate UX

### Architecture
- **Frontend-only**: Pure AsyncStorage, no backend, all data stubbed
- **Navigation**: Login -> 3-screen onboarding -> 4-tab main app (NOW/TODAY/CAPTURE/PROFILE)
- **State**: React Context (AppContext.tsx) with AsyncStorage persistence for preferences
- **Engine**: Readiness calculator, cognitive state classifier, chronotype estimator, task suggestion engine

### Key Files
- `constants/colors.ts` - Design tokens
- `constants/types.ts` - All data models
- `lib/engine.ts` - Readiness + suggestions logic
- `lib/stubData.ts` - Realistic stub data
- `context/AppContext.tsx` - Global state provider
- `components/` - ReadinessRing, TaskCard, MetricRow, DayArc
- `app/(tabs)/` - NOW, TODAY, CAPTURE, PROFILE tabs
- `app/focus-session.tsx` - Focus timer with return-point sheet
- `app/arcade.tsx` - 6 ADHD brain games hub

### Dependencies (beyond Expo defaults)
- @expo-google-fonts/dm-sans, jetbrains-mono, shippori-mincho
- @react-native-community/slider

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
