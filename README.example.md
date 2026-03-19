# Frontend Project Name

One-line description of what this frontend does and who it’s for.

## Links

- Production: https://example.com
- Staging: https://staging.example.com
- Storybook (optional): https://storybook.example.com
- Design docs (optional): ./design/docs

## Requirements

- Node: vXX
- Package manager: npm / pnpm / yarn

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run test
```

## Environment Variables

Create `.env.local`:

```bash
VITE_API_URL=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_USE_MOCK_API=false
```

## Architecture (TL;DR)

- Routing: TanStack Router
- Server State: TanStack Query
- Client State: Zustand
- Styling: Tailwind CSS
- Auth/Backend: Supabase
- Realtime: Supabase Realtime (Broadcast / Presence / Postgres Changes)

## Folder Structure

```text
src/
├── app/                    # Global app configuration (router, providers)
├── components/ui/          # Shared, reusable UI building blocks (reuse-first)
├── components/global/      # App-level shells (RootRoute, etc.)
├── features/               # Feature-first domains
│   ├── storybook/          # Storybook pages (marketing/auth)
│   ├── public/             # Public pages (marketing/auth)
│   └── dashboard/          # Authenticated application areas
├── services/               # Global singletons (api.ts, supabase.ts)
├── stores/                 # Truly global state (uiStore, etc.)
└── utils/                  # Shared pure helpers
```

## Component Rules

### Shared UI (`src/components/ui/`)

- Reuse-first: check existing components before creating new ones.
- Extend-not-duplicate: add optional props to existing shared components instead of creating near-copies.
- No business logic: no API calls, no domain coupling.

### Feature UI (`src/features/**/components/`)

- Domain-specific components only.
- Compose shared UI + feature hooks/stores.

### Layouts

- Layouts live inside the feature group they serve (not globally).
- Example: `src/features/dashboard/DashboardLayout.tsx`

## Routing

- Protected routes use `authGuard`.
- Guest-only routes use `guestGuard`.

## Auth

- Provider: Supabase Auth (email/password + OAuth if enabled)
- Post-auth redirect: preserve the originally requested protected URL and return to it after login/signup.

## Realtime

- Broadcast: ephemeral events (typing, cursors, transient UX signals)
- Presence: online user lists / connection state
- CDC (Postgres Changes): database-backed data synchronization

## Testing

- Unit: Vitest + React Testing Library
- E2E (optional): Playwright or Cypress

## CI/CD

- Build: `npm run build`
- Lint: `npm run lint`
- Test: `npm run test`
- Deploy: (document the pipeline and hosting target here)

## Troubleshooting

- Auth redirects not working: confirm `redirect` query param is preserved and auth session initializes before guard checks.
- Realtime not receiving updates: confirm RLS policies + publication + table replica identity (if needed).

