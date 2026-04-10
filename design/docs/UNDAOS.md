# Unda OS

UndaOS powers payments for this app. On the client, UndaOS is treated as a separate Supabase project with its own auth and tables.

## Client model

The client uses two Supabase clients:

- **App Supabase client**: connected to the app’s Supabase project. Used for app auth and app tables (e.g. `profiles`, `apps`, `api_keys`, `configs`).
- **Unda Supabase client**: connected to the UndaOS Supabase project. Used for Unda tables/views/functions (e.g. `accounts`, `items`, `payments`, `payments_v`).

The Unda Supabase client is created after the app session is established by exchanging the App session for an Unda session. The backend implementation of this exchange is intentionally treated as a black box by the frontend.

```mermaid
sequenceDiagram
    participant User
    participant ClientApp
    participant AppSupabase as App Supabase (Auth/DB)
    participant UndaAuth as unda-auth (token exchange)
    participant UndaSupabase as Unda Supabase (Auth/DB)

    User->>ClientApp: Sign in
    ClientApp->>AppSupabase: Login (email/password)
    AppSupabase-->>ClientApp: App session

    ClientApp->>UndaAuth: Call unda-auth (authorized by App session)
    UndaAuth-->>ClientApp: Unda session token

    ClientApp->>UndaSupabase: PostgREST queries (authorized by Unda session)
    UndaSupabase-->>ClientApp: Data
```

## Using the Unda client

Use the Unda Supabase client for Unda tables/views:

```ts
const unda = await getUndaSupabaseClient()

const { data, error } = await unda
  .from('payments_v')
  .select('*')
```

Use the App Supabase client for app tables:

```ts
const { data, error } = await supabase
  .from('profiles')
  .select('*')
```

## Notes

- The Unda client is lazy-loaded: the Unda session token is only fetched and the Unda Supabase client is only created the first time the app needs to query Unda.
- The client decides which tables to target by choosing the correct client (`supabase` vs `unda`) and the `.from('<table_or_view>')` argument.
- Authorization/scoping is enforced by the target project’s policies (RLS) based on the token in that client’s session.
