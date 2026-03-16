# Project Structure Rules

This document defines the strict architectural rules and folder structure for this Vite + React application. **AI Agents and Developers MUST adhere to these guidelines.**

## 1. Component Architecture & Rules

This project enforces a strict separation between **Shared UI** and **Feature UI**.

### 1.1 Shared Components (`src/components/ui/`)
*   **Definition**: Dumb, reusable, generic UI building blocks (e.g., `Button`, `Modal`, `Loader`, `FlashContainer`).
*   **RULE 1 - REUSE FIRST**: ALWAYS check this folder before creating a new component. If a generic component exists, you MUST use it.
*   **RULE 2 - EXTEND, DON'T DUPLICATE**: If an existing shared component lacks a feature you need, **edit the existing component** to add the feature (via new optional props) rather than creating a new variation or duplicating it.
*   **RULE 3 - NO BUSINESS LOGIC**: Never put business logic, API calls, or specific domain data in these components. They should rely entirely on props.

### 1.2 Feature Components (`src/features/[feature-name]/components/`)
*   **Definition**: Smart components tied to specific business logic or domain data (e.g., `LoginForm`, `BroadcastDemo`).
*   **Rule**: These components should compose Shared UI components and wire them up to hooks, stores, and API calls. They belong exclusively to their specific feature domain.

### 1.3 Layouts (`src/features/[feature-name]/[Name]Layout.tsx`)
*   **Rule**: Layouts are NOT global components. They must be co-located at the root of the feature group they serve (e.g., `src/features/dashboard/DashboardLayout.tsx`).

---

## 2. Project Folder Structure

```text
src/
├── app/                    # Global app configuration (router, providers)
├── components/ui/          # 🟢 SHARED UI: Check here first! (Button, Modal, etc.)
├── features/               # 🔴 FEATURE DOMAINS: Business logic lives here
│   ├── auth/               # Example feature module
│   │   ├── components/     # Feature-specific components (LoginForm)
│   │   ├── hooks/          # Feature-specific hooks
│   │   ├── pages/          # Route components
│   │   ├── services/       # API/Auth calls specific to feature
│   │   ├── stores/         # Zustand state for feature
│   │   └── AuthLayout.tsx  # Feature-specific layout
│   └── dashboard/          # Another feature domain...
├── realtime/               # Core realtime infrastructure (Legacy WebSocket)
├── services/               # Global singletons (api.ts, supabase.ts)
├── stores/                 # Truly global state (uiStore.ts)
└── utils/                  # Shared pure functions
```

## 3. Realtime Architecture

*   Use **Supabase Realtime** strategies via hooks located in the respective feature's `hooks/` folder.
*   **Broadcast**: For ephemeral, low-latency events (`useBroadcast`).
*   **Presence**: For tracking user online status (`usePresence`).
*   **CDC (Postgres Changes)**: For syncing critical database changes (`useCdc` using Subscribe-then-Fetch pattern).