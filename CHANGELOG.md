# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Settings (Private)**: Added guarded settings routes with `setting-home` and `payment-channels` pages.

### Changed
- **Dev Server Host**: `npm run dev` binds to `0.0.0.0` by default.
- **Docs**: Updated Supabase realtime_posts setup SQL to include required GRANTs (fixes "permission denied" errors).
- **User Menu**: Added Settings link to the user avatar dropdown.
- **Routes**: Settings routes are composed at the app router level (not inside dashboard routes).
- **Routes**: Settings uses its own layout route at the root level (not nested under `DashboardLayout`).
- **Settings Layout**: Added a simple back-to-dashboard nav.
- **Docs**: Documented that Realtime is enabled for Unda `payments` table only.

### Fixed
- 

## [0.0.0] - 2026-03-19

### Added
- **Global Loading Progress Bar**: Implemented `nprogress` bound to TanStack Router state to show a loading bar during route transitions.
- **Supabase Realtime Modules**: Added three new realtime architectures:
  - **Broadcast**: Ephemeral messaging (used for new "Typing..." indicator).
  - **Presence**: Tracks online users in a room.
  - **CDC (Postgres Changes)**: Syncs database inserts, updates, and deletes in real-time.
- **Remember Me Functionality**: Added persistent vs session storage toggling for Supabase Auth during login.
- **Typing Indicator**: Built using the new Supabase Broadcast module.
- **CRUD Operations on CDC**: Added ability to edit and delete realtime posts, which sync across all clients instantly.
- **Post-Auth Redirect Handling**: Added support for redirecting users back to the originally requested protected page after login/signup/OAuth.
- **README Template**: Added `README.example.md` as a starter structure for new frontend projects.
- **Internal Storybook Pages**: Added `_dev/storybook` with routes at `/storybook` and `/storybook/ui` for UI kit previews.

### Changed
- **Auth Loading State**: Fixed the `SocialAuthButton` spinner getting stuck if a user cancels the Google OAuth flow and returns to the app.
- **Realtime Architecture**: Refactored the generic WebSocket event bus pattern to rely on native Supabase Realtime hooks (`useBroadcast`, `useCdc`, `usePresence`) for better scalability.
- **README**: Updated architecture documentation to emphasize the strict separation between `components/ui` (Shared) and `features/[name]/components` (Feature-specific).
- **Stack Demo Rename**: Renamed the Hello World feature to Stack Demo and changed the route to `/stack-demo`.
- **Dashboard Status UI**: Moved global count and socket status out of the navbar into a fixed bottom-right status widget.
- **Global Status Widget**: Rendered the bottom-right status widget at the root level so it appears on all pages (Home/Auth/Dashboard).
- **Home Header Nav**: Moved the Dashboard link next to the logo (left side) and kept the avatar on the right.
- **Router Root Component**: Moved the root route UI shell (progress bar, flash container, modal, global status widget) into a shared `RootRoute` component.
- **Prod Build Dev-Route Omission**: The `_dev` route tree is only included when `VITE_ENABLE_DEV_ROUTES` is enabled in dev mode; production builds omit `_dev` and its bundled chunks.
- **Dev Routes Toggle**: `VITE_ENABLE_DEV_ROUTES=true` can be used to include `_dev` routes in non-dev builds (e.g. staging); omitted by default.
- **Project Rules (Persistence)**: Clarified when to use Zustand vs persisted storage vs session storage.
- **Project Rules (Folder Structure)**: Documented `src/_dev` and route module conventions.
- **Router Modularization**: Moved route definitions into layout-paired route modules (e.g., `HomeLayoutRoutes.tsx`, `AuthLayoutRoutes.tsx`, `DashboardLayoutRoutes.tsx`) and composed them in the app router.
- **Legacy Route Removal**: Removed the unused `/hello-world` legacy redirect route.
- **Not Found Page**: Moved `NotFoundPage` into `features/public/not-found/pages/`.
- **Storybook UI Kit**: Moved the global modal demo from Stack Demo into the internal Storybook UI kit page.
- **Global Rules**: Updated always-applied rules with a short project structure summary and conventions.

### Fixed
- **Auth Persistence Error**: Handled a missing `setPersistence` function error on the Supabase client when attempting to log in.
- **CSS Build Error**: Fixed Tailwind v4 build error related to `@apply` and `!important` in `nprogress` custom styles.
- **CDC Race Condition**: Implemented "Subscribe-then-Fetch" pattern to prevent missed database events during initial component load.
- **Guarded Route Direct Load**: Ensured `authGuard` initializes the auth session before deciding whether to redirect, so refreshing a protected route enforces the guard.
