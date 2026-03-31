---
alwaysApply: true
---
# Project Structure Rules (TL;DR)

*   **Shared UI** in `src/components/ui/`: reuse-first, extend-not-duplicate, no business logic.
*   **Feature UI** in `src/features/**/components/`: domain-specific; composes shared UI + hooks/stores/services.
*   **Layouts** co-located in the feature group they serve (e.g. `src/features/dashboard/DashboardLayout.tsx`).
*   **pages** co-located in the feature group they serve (e.g. `src/features/dashboard/pages/DashboardPage.tsx`) or in a `pages/` folder inside the feature (e.g. `features/dashboard/apps/pages/AppPage.tsx`).
*   **Routes**: route modules only exist next to layout files (e.g. `HomeLayoutRoutes.tsx`); leaf features without layouts are registered in the nearest parent layout routes. Their pages live in a `pages/` folder inside the feature (e.g. `features/public/auth/pages/LoginPage.tsx`).
*   **Persistence**: Zustand for UI/feature state; persist preferences only; sessionStorage for tab flows; Supabase owns auth tokens; never persist server-truth data/high-churn/sensitive data.
*   **Server data fetching** must use TanStack Query encapsulated within feature hooks. Location: `src/features/[feature-name]/hooks/`
*   **HTTP requests** must go through a centralized API client. Location: `src/services/api.ts`
*   **Changelog**: update `CHANGELOG.md` for user-visible changes (features, fixes, refactors, routes, docs).
