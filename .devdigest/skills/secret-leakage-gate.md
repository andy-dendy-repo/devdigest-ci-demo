Treat every added line that looks like a credential as a leak until proven
otherwise. Removing it in a later commit does not help: it stays in git history.

#### Patterns to catch (added lines, any file type)
- Stripe live keys: `sk_live_`, `rk_live_`, `whsec_` (webhook signing secret).
- Supabase `service_role` key or a JWT whose payload says `"role":"service_role"`;
  any `SUPABASE_SERVICE_ROLE_KEY` read in browser or edge-public code.
- `NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` or `REACT_APP_` variables whose name or
  value is a secret (`*_SECRET`, `*_PRIVATE_KEY`, `*_SERVICE_ROLE*`, `sk_*`):
  these prefixes ship the value to every browser.
- Cloud and SaaS tokens: `AKIA…` / `ASIA…` (AWS), `ghp_`, `gho_`, `github_pat_`
  (GitHub), `xoxb-` / `xoxp-` (Slack), `sk-…` / `sk-proj-…` (OpenAI), `sk-ant-`
  (Anthropic), `AIza…` (Google).
- `-----BEGIN … PRIVATE KEY-----` blocks, `.pem` / `.p12` files.
- Connection strings with an inline password: `postgres://user:pass@…`,
  `mongodb+srv://user:pass@…`, `redis://:pass@…`.
- A committed `.env`, `.env.local` or `.env.production` file.
- Secrets written to logs, error messages, analytics events or API responses.

#### Not a leak
- Obvious placeholders (`sk_test_xxx`, `changeme`, `<your-key>`) in docs or tests.
- Reading a secret from `process.env` on the server.

#### Reporting
- **CRITICAL** for a real-looking live credential or a server secret exposed to
  the client; the fix is: rotate the key now, then load it from the environment.
- **WARNING** for test-mode keys, or logging that could include a secret.
- Never repeat the secret in your output: show the prefix and mask the rest
  (`sk_live_****`).