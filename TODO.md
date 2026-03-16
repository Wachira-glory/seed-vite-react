# Future Roadmap & TODOs

This file tracks recommended features and architectural improvements for the application.

## 1. Global Utilities

- [ ] **Theme Toggle (Dark/Light Mode)**
    - **Goal**: Implement a theme store and Tailwind dark mode support.
    - **Why**: Standard feature for modern developer/financial tools.

- [ ] **Loading Progress Bar (NProgress)**
    - **Goal**: Add a top-bar progress indicator for route transitions.
    - **Why**: Provides visual feedback during lazy-loading delays.

## 2. Testing

- [ ] **E2E Testing**
    - **Goal**: Set up Playwright or Cypress.
    - **Why**: To test critical user flows (Login -> Dashboard -> Logout) in a real browser environment.

- [ ] **Real Backend Integration Testing**
    - **Goal**: Validate Supabase Auth and Realtime WebSockets against a live/staging environment.
    - **Why**: To ensure the application works correctly without mocks (verify `VITE_USE_MOCK_API=false`).
    - **Tasks**:
        - [ ] Verify Supabase Auth (Login/Signup/Logout/OAuth) with real credentials.
        - [ ] Verify Realtime WebSocket connection and event processing with a real server.

- [x] **Google OAuth Setup**
    - **Goal**: Configure Google OAuth in Google Cloud Console and Supabase Dashboard.
    - **Tasks**:
        - [x] Create Google Cloud Project & OAuth Client ID.
        - [x] Add Supabase Callback URL to Google Console.
        - [x] Add Google Client ID/Secret to Supabase Auth Providers.
        - [x] Test Login/Signup flows with real Google account.
        - [ ] Configure Supabase Auth URL allowlist for deployed environments (Site URL + Additional Redirect URLs), including GitLab Pages.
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
