# Expo Mobile Bootstrap (TypeScript + Supabase + i18n)

Production-ready Expo React Native starter optimized for free-tier infrastructure and a GitHub startup workflow.

## Stack

- Expo + React Native + TypeScript
- Supabase (Auth + Postgres via `@supabase/supabase-js`)
- i18n with `i18next` + `react-i18next` (`pt` and `en`)
- Global state with React Context

Why Context (instead of Zustand): for bootstrap phase, Context keeps dependencies and complexity lower while still covering auth/session toggling. This supports the free-tier/minimal-maintenance constraint.

## Project Structure

- `app/`
- `screens/`
- `components/`
- `navigation/`
- `services/`
- `hooks/`
- `context-or-store/`
- `utils/`
- `constants/`
- `assets/`
- `i18n/`
- `supabase/`

## Environment Variables

Copy `.env.example` to `.env` and fill values:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

Rules:

- Never commit `.env`.
- Only commit `.env.example` with placeholders.

## Setup

1. Install dependencies:
   `npm install`
2. Configure environment:
   `cp .env.example .env`
3. Start Expo:
   `npx expo start`

## Run Commands

- `npm run start`
- `npm run android`
- `npm run ios`
- `npm run web`
- `npm run lint`
- `npm run format`

## i18n Notes

- Translation files: `i18n/pt.json` and `i18n/en.json`
- Setup file: `i18n/index.ts`
- Helper hook: `i18n/useTranslate.ts`
- Sample translations are used in auth and dashboard screens.

## Navigation Scaffold

- Auth stack:
  - `LoginScreen`
  - `RegisterScreen`
- App stack:
  - `ParentDashboardScreen`
  - `ChildDashboardScreen`

## GitHub Feature Branch + PR Workflow

1. Create branch:
   `git checkout -b feat/your-feature`
2. Make focused commits using Conventional Commits:
   - `feat: ...`
   - `chore: ...`
   - `docs: ...`
3. Push branch:
   `git push -u origin feat/your-feature`
4. Open PR with:
   - scope
   - screenshots (if UI changed)
   - setup/verification notes

## Supabase

Supabase client is configured in `services/supabaseClient.ts` using Expo public env vars.
