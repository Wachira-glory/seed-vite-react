# Frontend Architecture Guide (Vite + React Realtime Platform)

This document defines the **standard architecture and conventions** for building the frontend application. It is intended for **developers and AI coding agents** to understand how the system should be structured and implemented.

> 💡 **For Architecture Decisions & Comparisons** (Why we didn't use Next.js or TanStack Start), please refer to **[STACK.md](./design/docs/STACK.md)**.

The stack is optimized for:

* realtime systems
* financial dashboards
* streaming data
* scalable SaaS applications

---

# Core Concepts

*   **Tech Stack**: Vite, React, TailwindCSS, TanStack (Router/Query), Zustand, Supabase, React Compiler (experimental).
*   **Architecture**: **Feature-First**. Code is organized by domain (e.g., `features/auth`, `features/dashboard`), not by type.
    *   **Shared**: `components/ui`, `services/api`, `realtime/` (generic code).
    *   **Feature**: `features/` (business logic, pages, specific stores).
*   **Routing**: **TanStack Router** with lazy loading.
    *   **Protected Routes**: Use `authGuard`.
    *   **Guest Routes**: Use `guestGuard` (redirects logged-in users).
*   **Client State (Zustand)**:
    *   **Server**: TanStack Query (encapsulated in feature hooks).
    *   **Client/Realtime**: Zustand (feature-scoped stores).
*   **Realtime**: Supabase Realtime (Broadcast, Presence, Postgres Changes) -> Feature Hooks.
*   **SSG**: Selective pre-rendering for SEO-critical pages (like landing). Automated via `src/static-build.tsx` crawling routes with `staticData: { ssg: true }`.
*   **Testing**: Vitest + React Testing Library. Tests co-located with source files.

---

# Shared UI Library

Located in `src/components/ui/`. Managed via `uiStore`.

*   **Feedback**: `FlashContainer` (toasts), `Modal` (global dialog).
*   **Status**: `Loader`, `Skeleton`, `ErrorFallback`, `NotFoundPage`, `ProgressBar` (nprogress).
*   **Navigation**: `Breadcrumbs` (auto-generated from router data).
*   **SEO**: `SeoHead` (meta tags).

---

# Project Structure

---

# Project Folder Structure

```
public
├── assets                  # Static files (images, svgs) - Served at /assets/
src
├── _dev                    # Internal-only pages (storybook, UI kit). Omitted from prod by default.
│   ├── devRoutes.tsx       # Dev-only route tree (conditionally composed in router.tsx)
│   └── storybook/          # Internal storybook pages
├── app
│   ├── router.tsx          # Central route orchestrator (disable features here)
│   ├── providers.tsx       # Global React context providers
│
├── components
│   ├── global              # App-level shells (RootRoute, etc.)
│   └── ui                  # Shared, reusable UI building blocks (Modal, Loader, etc.)
├── features                # Feature-first modules
│   ├── public              # Public-facing features
│   │   ├── auth            # Authentication (Login/Signup)
│   │   │   ├── components  # Auth UI (LoginForm, SignupForm)
│   │   │   ├── pages       # Auth Routes (LoginPage, SignupPage)
│   │   │   ├── services    # Auth Service
│   │   │   ├── stores      # Auth Store
│   │   │   ├── utils       # Guards
│   │   │   └── AuthLayout.tsx      # Auth Layout (No Nav)
│   │   │   └── AuthLayoutRoutes.tsx # Routes paired with AuthLayout
│   │   │
│   │   ├── home            # Landing Page
│   │   │   ├── pages       # HomePage
│   │   │   └── HomeLayout.tsx       # Marketing Layout
│   │   │   └── HomeLayoutRoutes.tsx # Routes paired with HomeLayout
│   │   ├── not-found       # Not Found (404)
│   │   │   └── pages/NotFoundPage.tsx
│   │
│   ├── dashboard           # Authenticated App Features
│   │   ├── DashboardLayout.tsx       # Dashboard Layout (Side/Top Nav)
│   │   ├── DashboardLayoutRoutes.tsx # Routes paired with DashboardLayout
│   │   ├── stack-demo      # Feature Module
│   │   │   ├── components
│   │   │   ├── pages
│   │   │   └── ...
│
├── realtime                # Core realtime infrastructure
│   ├── websocket.ts        # Generic WebSocketClient class
│   └── eventBus.ts         # Generic Pub/Sub emitter
│
├── services                # Global services
│   ├── api.ts              # Centralized HTTP client
│   └── supabase.ts         # Backend/Auth client
│
├── mock                    # Mock API Infrastructure
│   └── mockSupabase.ts     # Mock Supabase implementation
│
├── stores                  # Global data models/types (formerly entities)
├── utils                   # Helper functions
└── styles                  # Global CSS
├── main.tsx                # Client-side entry point
├── test-setup.ts           # Vitest setup file
└── static-build.tsx        # Server-side entry point for SSG build
```

---

# Layout Architecture

The application uses three distinct layouts to serve different user contexts. Layouts are **co-located within their respective feature modules**, rather than in a central components folder. This ensures that features own their structural presentation.

1.  **HomeLayout** (`features/public/home/HomeLayout.tsx`):
    *   **Context**: Public Landing Page.
    *   **Structure**: Marketing header (Sign In / Get Started), content area, and footer.
    *   **Navigation**: Dynamic based on auth state.

2.  **AuthLayout** (`features/public/auth/AuthLayout.tsx`):
    *   **Context**: Login and Signup pages.
    *   **Structure**: Clean, centered form container with no main navigation bar. Includes a "Back to Home" link.
    *   **Purpose**: Focus user attention on the authentication task.

3.  **DashboardLayout** (`features/dashboard/DashboardLayout.tsx`):
    *   **Context**: Authenticated application area (e.g., `/stack-demo`).
    *   **Structure**: Top navigation bar with User Avatar and Breadcrumbs. Global status widget is rendered at root (bottom-right).
    *   **Purpose**: Main application interface for logged-in users.

**Pattern**: Layouts are placed at the root of a feature group (e.g., `features/dashboard/`) so that all sub-features (e.g., `features/dashboard/stack-demo/`) share that common structure via the router.

---

# Testing Strategy

*   **Tools**: Vitest + React Testing Library.
*   **Location**: Co-located with source (`MyComponent.test.tsx` next to `MyComponent.tsx`).
*   **Run**: `npm run test`

---

# Routing (TanStack Router)

The application uses **TanStack Router** for routing.
Routes should be **lazy loaded** to reduce bundle size.

### Route Modules

Routes are paired with layouts and composed in `src/app/router.tsx`:

*   `HomeLayoutRoutes.tsx` pairs with `HomeLayout.tsx`
*   `AuthLayoutRoutes.tsx` pairs with `AuthLayout.tsx`
*   `DashboardLayoutRoutes.tsx` pairs with `DashboardLayout.tsx`

If a feature does not have its own layout, its routes live in the nearest parent layout routes file (e.g. `stack-demo` routes live under `DashboardLayoutRoutes.tsx`).

### Protected Routes (Auth Guard)

Routes can be protected using the reusable `authGuard` utility.

```tsx
import { authGuard } from '@/features/public/auth/utils/authGuard'

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'dashboard',
  component: Dashboard,
  beforeLoad: ({ location }) => authGuard({ location })
})
```

### Guest Routes (Guest Guard)

Routes that should NOT be accessible to logged-in users (like Login/Signup) use `guestGuard`.

```tsx
import { guestGuard } from '@/features/auth/utils/guestGuard'

const loginRoute = createRoute({
  beforeLoad: () => guestGuard() // Redirects to /stack-demo if logged in
})
```

---

# Dev Routes (`src/_dev/`)

Internal development pages (like `/storybook`) live under `src/_dev/` and are wired through a separate dev-only route tree.

*   **Default behavior**: Enabled in local dev, omitted from production builds.
*   **Route prefix**: `/storybook`
*   **Why**: Keep internal UI-kit/demo pages out of production artifacts by default.

### Enable Dev Routes in Staging/Production

Dev routes are gated at build time via a compile-time flag. To include them in a non-dev environment (e.g. staging), set:

```bash
VITE_ENABLE_DEV_ROUTES=true
```

To force-disable them even in dev:

```bash
VITE_ENABLE_DEV_ROUTES=false
```

Then build using a non-dev mode (example: staging):

```bash
npm run build -- --mode staging
```

Important: because this is a build-time flag, you must rebuild to enable/disable dev routes.

---

# Static Site Generation (SSG) & SEO

The project supports selective **Static Site Generation (SSG)** for SEO-critical pages (like landing pages) while keeping other parts of the app as a standard SPA. We also use `react-helmet-async` for dynamic metadata management.

*   **Config**: Routes are marked for pre-rendering directly in `src/app/router.tsx` using `staticData: { ssg: true }`.
*   **Automated Discovery**: `src/static-build.tsx` exports a `routesToPrerender` array by recursively crawling the router tree and extracting paths with `ssg: true`. This ensures the build script always knows which pages to generate without manual configuration.
*   **Build Script**: `prerender.js` (in root) imports the server bundle, iterates over `routesToPrerender`, renders each page to HTML, and saves it to the `dist` folder.
*   **Server Entry**: `src/static-build.tsx` - Handles the server-side rendering logic using `renderToString` and `createMemoryHistory`.
*   **Client Entry**: `src/main.tsx` - Smart hydration logic. It checks if the root element contains pre-rendered content (checking for `<!--app-html-->` placeholder absence or child nodes).
    *   If pre-rendered content exists: Uses `hydrateRoot` for seamless takeover.
    *   If empty (SPA mode/Dev): Uses `createRoot` for standard client-side rendering.
*   **Component**: Use `<SeoHead />` (`src/components/ui/SeoHead.tsx`) to inject title/meta tags.

To build the static site: `npm run build:ssg`

---

# Centralized API Client

All HTTP requests must go through a centralized API client.

Location: `src/services/api.ts`

Features should use this generic client inside their feature-specific hooks.

---

# Server State (TanStack Query)

All server data fetching must use **TanStack Query** encapsulated within feature hooks.

Location: `src/features/[feature-name]/hooks/`

Example:

```ts
export function useTodoQuery(id: number) {
  return useQuery({
    queryKey: ["todo", id],
    queryFn: () => api(`/todos/${id}`)
  })
}
```

---

# Realtime Architecture

Realtime features are now implemented using **Supabase Realtime** strategies, accessed directly via feature-specific hooks.

*   **Broadcast**: For ephemeral, low-latency events (e.g., Typing Indicators, Mouse Cursors).
    *   *Implementation*: `useBroadcast` hook.
*   **Presence**: For tracking user online status.
    *   *Implementation*: `usePresence` hook.
*   **CDC (Postgres Changes)**: For syncing critical data from the database (e.g., Feeds, Payments).
    *   *Implementation*: `useCdc` hook (Subscribe -> Fetch Pattern).

### Legacy WebSocket
A legacy `WebSocketClient` and `EventBus` are still available in `src/realtime/` for connecting to raw WebSocket servers if needed, but Supabase Realtime is preferred for new features.

---

# Client State (Zustand)

Zustand manages **client-side state** and **realtime entity updates**. Stores should be scoped to their feature unless they are truly global (like Auth or User Settings).

Location: `src/features/[feature-name]/stores/`

Persistence rules:
*   **Zustand (default)**: resets on refresh.
*   **Zustand persist (localStorage)**: preferences only; persist minimal fields; never tokens/secrets.
*   **sessionStorage**: tab-lifetime flows (e.g., post-auth redirect); clear after use.
*   **Supabase**: owns auth token persistence; do not store tokens manually.

---

# Authentication & Config

*   **Provider**: Supabase Auth (Google OAuth enabled).
*   **Authorization**: RLS (Database level).
*   **Strict Login**: Enforced via client-side "Post-Login Check" (blocks new user creation on login attempt) + `delete_user_self` RPC.
*   **Mock Mode**: `VITE_USE_MOCK_API=true` simulates auth without backend.
*   **Env Vars**: `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.

---

# Summary

This architecture provides:

*   **Decoupled Features**: Easy to add, remove, or disable domains.
*   **Fast Development**: Vite and Hot Module Replacement.
*   **Scalable Routing**: TanStack Router.
*   **Reliable Server State**: TanStack Query.
*   **Production Realtime**: Supabase Realtime (Broadcast/Presence/CDC).
*   **Selective SSG**: Best of both worlds (SEO + SPA).

It is designed for **realtime financial dashboards, developer platforms, and streaming data systems**.

---

# Vite Template Info

## Official Plugins

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
