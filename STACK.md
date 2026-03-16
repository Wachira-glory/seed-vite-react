# Stack Architecture Decisions & Comparisons

This document explains *why* the Vite + TanStack Router (Hybrid SSG/SPA) architecture was chosen for this project, specifically comparing it against popular full-stack frameworks like Next.js and TanStack Start.

The core requirement for this project is building **realtime financial dashboards** and **streaming data systems**.

---

## 1. Vite Hybrid SPA/SSG vs. Next.js (App Router)

Why did we choose this architecture over a framework like Next.js?

### Superior Realtime Capabilities (The Deciding Factor)
*   **This Setup**: Because this is fundamentally a Single Page Application (SPA), state lives in the browser memory for a long time. A WebSocket connection established on login will persist smoothly across all page navigations.
*   **Next.js**: The App Router paradigm heavily relies on server components and frequent server round-trips for navigation, which can complicate long-lived persistent connections and client-side realtime state synchronization.

### Type-Safe Routing
*   **This Setup**: TanStack Router provides **100% type-safe routing**. You cannot link to a non-existent page, and search parameters are strictly typed.
*   **Next.js**: Uses file-system routing. While easier to set up initially, it is inherently less type-safe and relies on magic string paths.

### Deployment Flexibility
*   **This Setup**: The build output (`dist/`) is purely static HTML, CSS, and JS. It can be hosted anywhere for pennies (S3, Nginx, Cloudflare Pages, Netlify) without requiring a Node.js runtime.
*   **Next.js**: Heavily optimized for Vercel. Deploying Next.js elsewhere (especially with SSR features) often requires running a Node server or dealing with complex serverless adapters (OpenNext).

### Explicit Data Fetching
*   **This Setup**: Data fetching is handled strictly on the client using TanStack Query. Cache invalidation, optimistic updates, and background refetching are explicit and predictable.
*   **Next.js**: Blurs the line between server and client fetching. While `await fetch()` on the server is easy, managing client-side cache invalidation (via server actions or `revalidatePath`) can introduce steep learning curves and unexpected behaviors.

**Verdict**: If SEO is the *only* priority, Next.js is superior. However, for an interactive, realtime financial dashboard where persistent state and deployment flexibility are paramount, this Vite + TanStack Router setup is the superior choice.

---

## 2. Vite Hybrid SPA/SSG vs. TanStack Start

TanStack Start is a full-stack React framework built *on top* of TanStack Router. Since we are already using TanStack tools, why not use Start?

### Paradigm & Rendering
*   **This Setup**: **Client-Heavy (SPA) with a dash of SSG.** The app boots up in the browser, establishes WebSockets, and handles all logic client-side. We use a custom script for SEO pages.
*   **TanStack Start**: **Full-Stack / Server-First (SSR/RPC).** It brings "Server Functions" (RPCs) and Server-Side Rendering (SSR) out of the box.

### The "Realtime / WebSocket" Factor
*   **This Setup (Winner for Realtime)**: Because you are a pure SPA once loaded, your WebSocket connection lives uninterrupted. You navigate from `/dashboard` to `/settings`, and the WebSocket doesn't drop because the page never actually unloads.
*   **TanStack Start**: Like Next.js, Start relies heavily on server-side data loading. While you *can* do WebSockets, the mental model is geared toward request/response (RPCs, loaders). Managing a global, persistent WebSocket connection alongside server-rendered route transitions can sometimes feel like fighting the framework.

### Developer Experience & Boilerplate
*   **This Setup**: Requires manually maintaining `prerender.js`, `static-build.tsx`, and `static-routes.ts`. API endpoints are managed separately (e.g., Supabase).
*   **TanStack Start (Winner for DX)**: SSG and SSR are built-in. Offers "end-to-end type safety" where you can write backend code directly in your React files using `createServerFn`.

### Deployment
*   **This Setup (Winner for Simplicity/Cost)**: Output is a static `dist` folder. Host it anywhere for cheap. No server required.
*   **TanStack Start**: Requires a running Node.js server or Edge runtime to execute the server functions and SSR.

**Verdict**: We stick with our current setup because our backend (Supabase) is separate, our primary data source is streaming (WebSockets), and we prioritize cheap, static hosting over having server functions co-located with our frontend code.
