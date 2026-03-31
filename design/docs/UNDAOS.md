# Unda OS

UndaOS powers payments for this app. We embed UndaOS payment tables in the UI and query them using a dedicated Supabase client.

UndaOS is accessed by our platform as a multi-tenant system:
- It exposes both public and private tables.
- Data is scoped to a platform tenant.

## Authentication model

Each tenant is provisioned an UndaOS API user. This provides isolation between tenants and avoids sharing end-user credentials with UndaOS.

The client app ends up with two JWTs:
- **App JWT**: issued by the app’s Supabase project (end-user auth)
- **UndaOS JWT**: issued by the UndaOS Supabase project (tenant-scoped API access)

## How the UndaOS JWT is obtained

1. The user signs in to the app’s Supabase backend and receives the **App JWT**.
2. After auth, the client calls a guarded app backend function named **unda-auth** to exchange for an **UndaOS JWT**.
3. **unda-auth** requires a valid **App JWT** (it must not be callable without an authenticated app session).
4. **unda-auth** authenticates to UndaOS using the tenant’s UndaOS API user credentials and returns the **UndaOS JWT** to the client.
5. The client initializes a second Supabase client for UndaOS using the **UndaOS JWT** and can now access UndaOS features (PostgREST, Edge Functions, Realtime, etc.).

```mermaid
sequenceDiagram
    participant User
    participant ClientApp
    participant AppSupabase as App Supabase (Auth/DB)
    participant UndaAuth as App Function: unda-auth (guarded)
    participant Unda as UndaOS

    User->>ClientApp: Sign in
    ClientApp->>AppSupabase: Login (email/password)
    AppSupabase-->>ClientApp: App JWT (user session)

    ClientApp->>UndaAuth: Call unda-auth (Authorization: App JWT)
    Note over UndaAuth: Reject if App JWT is missing/invalid
    UndaAuth->>Unda: Sign in with tenant API user
    Unda-->>UndaAuth: UndaOS JWT (tenant session)
    UndaAuth-->>ClientApp: UndaOS JWT

    ClientApp->>Unda: PostgREST queries (Authorization: UndaOS JWT)
    Unda-->>ClientApp: Data
    ClientApp->>Unda: Realtime subscribe (payments only) (Authorization: UndaOS JWT)
    Unda-->>ClientApp: Realtime events
    ClientApp->>Unda: Edge Function invoke (Authorization: UndaOS JWT)
    Unda-->>ClientApp: Function response
```

## UndaOS API Endpoints

UndaOS provides:
- **Auth**: obtain an access token (JWT)
- **Public API**: public integration endpoints (still platform-scoped via `x-platform-uid`)
- **PostgREST CRUD**: direct table access (authenticated with the **UndaOS JWT**)
- **Edge Functions (Internal API)**: authenticated business logic endpoints (also uses the **UndaOS JWT**)

[Unda API docs](https://supabase-seed-430afd.gitlab.io/)

### Auth

- **Login**: authenticate a user and return an `access_token` (JWT).
  - Inputs: `grant_type=password`, `email`, `password`
  - Output: `{ access_token, user }`

### Public API (Accounts, Payments, Items, Channels)

Public endpoints are intended for unauthenticated integrations but still require platform scoping (documented as `x-platform-uid`, plus API key auth in the spec).

- **Accounts**
  - Get Public Account Details (lookup by `uid`, `slug`, `p_fk`)
- **Payments**
  - Get Public Payment Details (lookup by `public_id`, `txn_id`, `account_slug`)
  - Initiate Public M-Pesa Charge (STK push): `customer_no`, `amount`, `reference`, `details`
- **Items**
  - Get Public Items (list items for an account): `account_slug`
- **Channels**
  - Get Public Channels (list available payment channels)

### Authenticated APIs (UndaOS JWT required)

Once the client has an **UndaOS JWT**, it can access UndaOS Supabase services, including PostgREST, Edge Functions, and Realtime (when enabled for the tenant/table).

- **Accounts (CRUD)**: list/create/update/delete accounts (supports `select=*` and filtering by `id`).
- **Payments (CRUD)**: list/create payments (supports `select=*`).
- **Items (CRUD)**: list items.
- **Channels (CRUD)**: list channels.

**Realtime tables**
- `payments` (only)

Notes:
- Authenticated CRUD + internal endpoints are documented with `bearerAuth`.
- Internal payment initiation supports a channel `api_key` parameter.
