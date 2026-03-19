# Future Roadmap & TODOs

This file tracks recommended features and architectural improvements for the application.

## 1. Global Utilities

- [ ] **Theme Toggle (Dark/Light Mode)**
    - **Goal**: Implement a theme store and Tailwind dark mode support.
    - **Why**: Standard feature for modern developer/financial tools.

## 2. Testing

- [ ] **E2E Testing**
    - **Goal**: Set up Playwright or Cypress.
    - **Why**: To test critical user flows (Login -> Dashboard -> Logout) in a real browser environment.

- [x] **Cloud account Setup**
    - **Goal**: Set up and document the cloud accounts (Google, Resend, Supabase) for the project.
    - [x] Update CLOUD.md with account details.

- [x] **Google OAuth Setup**
    - **Goal**: Configure Google OAuth in Google Cloud Console and Supabase Dashboard.
    - **Tasks**:
        - [x] Create Google Cloud Project & OAuth Client ID.
        - [ ] Get the supabase callback URL from the Supabase Dashboard. Authentication > Providers - Google. https://[project-ref].supabase.co/auth/v1/callback
        - [x] Add Supabase Callback URL to Google Console. [Auth CLients](https://console.cloud.google.com/auth/clients?authuser=1). Update the Authorised Redirect URL.
        - [x] Add Google Client ID/Secret to Supabase Auth Providers.
        - [x] Test Login/Signup flows with real Google account.
        - [ ] Configure Supabase Auth URL allowlist for deployed environments (Site URL + Additional Redirect URLs)
          - [ ] http://updateSupabaseDefaultSiteUrl:3000 (site URL so you can know and update with prod)
          - [ ] http://localhost:*/** (local dev)
          - [ ] https://[project-id]-*.github.io/** (github pages)
          - [ ] https://[project-id]-*.vercel.app/** (vercel)
          - [ ] https://[project-id]-*.netlify.app/** (netlify)
          - [ ] https://[project-id]-*.web.app/** (firebase hosting)
          - [ ] https://[project-id]-*.firebaseapp.com/** (firebase hosting alt domain)
          - [ ] https://[project-id]-*.gitlab.io/** (gitlab pages)
          - [ ] https://[project-id]-*.pages.dev/** (cloudflare pages)
          - [ ] https://[project-id]-*.amplifyapp.com/** (aws amplify)
          - [ ] https://[project-id]-*.onrender.com/** (render)
          - [ ] https://[project-id]-*.up.railway.app/** (railway)
          - [ ] https://[project-id]-*.fly.dev/** (fly.io)
          - [ ] https://[project-id]-*.herokuapp.com/** (heroku)
          - [ ] https://[project-id]-*.ondigitalocean.app/** (digitalocean app platform)
          - [ ] https://[project-id]-*.surge.sh/** (surge)
        - [ ] Configure Supabase Auth Session Settings (JWT Expiry, Refresh Token Validity) in Supabase Dashboard.
        - [ ] Decide on Session Persistence strategy and update client config if needed.
              - **localStorage** (default): Persists across browser restarts. User stays logged in until explicit logout.
              - **sessionStorage**: Clears when the tab/window is closed.
                  - *Note*: `sessionStorage` is specific to a single tab/window context. Opening a new tab (even for the same domain) starts a new, empty session. It does NOT share state between tabs.


- [x] **Secure User Deletion (Self-Service)**
    - **Goal**: Allow users to delete their own account securely (required for fixing the OAuth loophole).
    - **Implementation**:
        1.  **Create Postgres Function**: Run this in Supabase SQL Editor.
            ```sql
            -- Create a function that allows a user to delete themselves
            create or replace function public.delete_user_self()
            returns void
            language plpgsql
            security definer
            as $$
            begin
              -- Delete the user from auth.users based on their own ID
              delete from auth.users where id = auth.uid();
            end;
            $$;

            -- Grant execute permission to authenticated users
            grant execute on function public.delete_user_self to authenticated;
            ```
        2.  **Update Frontend**: Call this RPC function in `LoginPage.tsx` before signing out.

## 3. Performance

- [x] **Code Splitting Optimization**
    - **Goal**: Analyze bundle size and optimize chunking.
    - **Why**: Ensure fast initial load times as the app grows.
    - **Update**: Implemented `manualChunks` in `vite.config.js` to split vendor libraries (React, TanStack, Supabase, Utils). Reduced main chunk size significantly.

## 4. Realtime Features Implementation

- [x] **Legacy WebSocket Demo**
    - **Goal**: Restore echo.websocket.org demo for raw WebSocket testing.
    - **Status**: Implemented in `EchoWebSocketDemo.tsx`.

- [x] **Supabase Presence Demo**
    - **Goal**: Show online users using Supabase Realtime Presence.
    - **Status**: Implemented in `PresenceDemo.tsx`.

- [x] **Supabase CDC Demo**
    - **Goal**: Show real-time database changes (Postgres Changes).
    - **Status**: Implemented in `CdcDemo.tsx`.

## 5. Realtime Setup (Supabase Database)

To enable the Presence and CDC demos, you must run the following SQL in your Supabase SQL Editor:

```sql
-- 1. Create the table for CDC Demo
create table if not exists public.realtime_posts (
  id bigint generated by default as identity primary key,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Realtime for the table
alter publication supabase_realtime add table public.realtime_posts;

-- 3. Grant table + sequence privileges
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.realtime_posts to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- 4. Enable Row Level Security (RLS)
alter table public.realtime_posts enable row level security;

-- 5. Create Policy to allow authenticated users to read
create policy "Allow authenticated read access"
  on public.realtime_posts
  for select
  to authenticated
  using (true);

-- 6. Create Policy to allow authenticated users to insert
create policy "Allow authenticated insert access"
  on public.realtime_posts
  for insert
  to authenticated
  with check (true);

-- 7. Create Policy to allow authenticated users to update
create policy "Allow authenticated update access"
  on public.realtime_posts
  for update
  to authenticated
  using (true)
  with check (true);

-- 8. Create Policy to allow authenticated users to delete
create policy "Allow authenticated delete access"
  on public.realtime_posts
  for delete
  to authenticated
  using (true);

-- Note: In a real app, restrict insert/update/delete to authenticated users or specific roles!
```

## 6. Design

- [ ] **Update Project** with your own project details README.md from README.example.md
- [ ] **Deploy to CI/CD and update README with deployed link** Deploy the vanilla for CI/CD flows from the beginning
- [ ] **Start Planning the application** and planning.dbml . This is your rough draft of everything before you separate teh Schema, Stories, UI and UX files
- [ ] **Design DB Schema** and schema.dbml
- [ ] **Design User Stories** and stories.md
- [ ] **Design UI Structure of pages and elements** and ui.md
- [ ] **Design UX Flows of the user** and ux.md

## 7. Implementation Prompt Engineering
- [ ] **Start Implementing the application**
    - [ ] **Implement the UI**
        - [ ] **Create pages and components** focus on flow and pages and sections, public, private etc
        - [ ] **Style components using Tailwind CSS** 
    - [ ] **Implement the UX**
        - [ ] **Define user flows** focus on user transitions through the application
        - [ ] **Create navigation menus**
        - [ ] **Implement form validation**
    - [ ] **Implement the DB/Backend**
        - [ ] **Set up Supabase**
        - [ ] **Set up Supabase Project and CI/CD**
        - [ ] **Push to deploy and migrate**
