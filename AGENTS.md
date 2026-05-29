## Cursor Cloud specific instructions

- Use `npm run dev -- --hostname 127.0.0.1 --port 3002` for local Cloud smoke testing so this app does not collide with the other Next.js apps in the workspace.
- `npm run build` needs at least placeholder `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` values; real auth, premium, bonus, reward, and webhook flows require the actual Supabase and Stripe environment values from `.env.example`.
- The current `npm run lint` script invokes the legacy interactive `next lint` setup prompt when no ESLint config exists; use `npx tsc --noEmit` as the non-interactive sanity check until lint is configured.
