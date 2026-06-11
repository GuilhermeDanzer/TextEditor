# services

API wrappers and React Query hooks live here.

Convention:

- `*.api.ts` — pure `fetch`/`axios` calls returning typed promises.
- `*.service.ts` — React Query hooks (`useQuery` / `useMutation`) built on top of the `*.api.ts` functions.

Components should always consume the hooks, never call the raw API layer directly.
