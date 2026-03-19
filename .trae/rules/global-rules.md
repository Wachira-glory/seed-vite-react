---
alwaysApply: true
---
# Project Guide (Summary)

## Structure Rules (TL;DR)

*   **Shared UI** lives in `src/components/ui/`: reuse-first, extend-not-duplicate, no business logic.
*   **Feature UI** lives in `src/features/**/components/`: domain-specific; composes shared UI + hooks/stores/services.
*   **Layouts** are co-located in the feature group they serve (e.g. `src/features/dashboard/DashboardLayout.tsx`).
*   **Routes**: route modules only exist next to layout files (e.g. `HomeLayoutRoutes.tsx`); leaf features without layouts are registered in the nearest parent layout routes. Their pages live in a `pages/` folder inside the feature (e.g. `features/public/auth/pages/LoginPage.tsx`).
*   **Dev pages** live in `src/_dev/` and are omitted from prod by default (gated at build time).
*   **Persistence**: Zustand for UI/feature state; persist preferences only; sessionStorage for tab flows; Supabase owns auth tokens; never persist server-truth data/high-churn/sensitive data.
*   **Server data fetching** must use TanStack Query encapsulated within feature hooks. Location: `src/features/[feature-name]/hooks/`
*   **HTTP requests** must go through a centralized API client. Location: `src/services/api.ts`
*   **Changelog**: update `CHANGELOG.md` for user-visible changes (features, fixes, refactors, routes, docs).
