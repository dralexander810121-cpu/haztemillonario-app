## Cursor Cloud specific instructions

- This is a Next.js 14 lottery app; standard commands are in `package.json`.
- `npm run lint` invokes the interactive `next lint` setup prompt because no ESLint config is committed. Use `npx tsc --noEmit` as the non-interactive check until an ESLint config is added.
- `npm run build` requires `STRIPE_SECRET_KEY` to be set because the Stripe checkout route constructs a Stripe client during page-data collection. Use a real Stripe test secret for checkout/webhook E2E; placeholders only prove compile/startup.
- `/generador` is auth-protected in local dev and redirects to registration/login without a test account.
