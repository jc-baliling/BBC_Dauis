# Security Audit – Anchor Radio 106.9FM / Bible Baptist Church Website

**Date:** December 19, 2026
**Stack:** Next.js (App Router) + TypeScript, Tailwind, shadcn/ui, GSAP, Supabase, Vercel, RadioJar stream

## 0. Scope and limits (read first)

- **This is a design-level audit.** It reviews the architecture and specifications in `CODEX_IMPLEMENTATION.md`, `ANCHOR_RADIO_SITE_DESIGN.md`, `ANCHOR_RADIO_MOBILE_DESIGN.md`, `OUR_STORY_PAGE_DESIGN.md`, `RADIOJAR_PLAYER_IMPLEMENTATION.md`, `AGENTS.md` and the uploaded reference HTML files.
- **No source code, database, Vercel settings or live site were reviewed.** Nothing here proves the real project is secure. Section 9 lists what is needed for a code-level audit, and section 8 gives commands Codex can run now.
- Nothing pasted into the conversation was a secret. The RadioJar stream URL and station ID are public, and the old Caster public token is public by design (it is being removed). **Never paste a Supabase `service_role` key, an API key or a password into a chat or a markdown file.**
- This is not legal advice. Section 7 notes privacy duties for you to confirm with a qualified person.

## 1. Summary

| # | Finding | Severity | Status |
|---|---|---|---|
| 1 | Public write endpoints (requests, contact, PDF leads) can be spammed or abused | **High** | Plan has a honeypot only. Needs more |
| 2 | Supabase tables hold personal data (names, phones, prayer requests); a wrong RLS rule exposes all of it | **High** | Planned correctly. Must be verified |
| 3 | Admin area (planned later) could rely only on middleware for protection | **High** | Not built yet. Rules below |
| 4 | Account takeover (GitHub, Vercel, Supabase, domain, RadioJar, Facebook) | **High** | Not covered by the specs |
| 5 | No security headers or Content-Security-Policy in the specs | Medium | Missing |
| 6 | Notification emails can include untrusted text | Medium | Missing rules |
| 7 | In-memory rate limiting does not work on Vercel serverless | Medium | The spec suggests a "simple IP limit" |
| 8 | Secrets and environment variable handling | Medium | Needs rules |
| 9 | Dependency and framework updates | Medium | Not covered |
| 10 | Personal data privacy (notice, consent, retention) | Medium | Not covered |
| 11 | Reference files contain CDN scripts and inline scripts that must not be copied | Low | Mentioned, needs a check |
| 12 | Now-playing route, player and external links | Low | Mostly fine, details below |

---

## 2. Findings and fixes

### 2.1 HIGH – Public write endpoints (`/api/requests`, `/api/contact`, `/api/download`)
**Risk:** bots can fill the database, send thousands of emails to the studio, run up Supabase and Resend limits, or inject junk and links. A honeypot field stops only the simplest bots.

**Fix (all of these):**
1. **Validate on the server** with Zod and hard limits: name 1–80 characters, message 1–600, type from a fixed list, phone matching a simple pattern. Reject unknown fields. Limit the request body size (about 10 KB).
2. **Rate limit with a shared store**, for example Upstash Redis with `@upstash/ratelimit` (5 requests per IP per 10 minutes per endpoint). An in-memory counter does not work on Vercel, because each request may run in a fresh instance.
3. **Add a bot challenge:** Cloudflare Turnstile (free, privacy-friendly) on the request and contact forms, verified server-side. Keep the honeypot as a second layer.
4. **Check the `Origin` header** on every `POST` and reject requests from other sites.
5. **Return generic errors.** Never return stack traces, SQL errors or table names.
6. Cap how many requests the studio email can generate (for example, send a digest if more than 10 arrive in an hour).

```ts
// src/lib/rate-limit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const limiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "10 m"),
  prefix: "rl:requests",
});

// src/app/api/requests/route.ts  (outline)
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin !== process.env.NEXT_PUBLIC_SITE_URL) return new Response("Forbidden", { status: 403 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { success } = await limiter.limit(ip);
  if (!success) return new Response("Too many requests", { status: 429 });
  // 1) parse JSON with a size limit  2) Zod .strict() parse
  // 3) verify the Turnstile token server-side  4) insert  5) send email (escaped)
}
```

### 2.2 HIGH – Supabase Row Level Security
**Risk:** the tables `listener_requests`, `messages` and `download_leads` contain personal data. One missing `enable row level security` or one broad policy exposes everything through the public API key.

**Fix:**
- Enable RLS on **every** table in the `public` schema. **No `select` policy for the public (anon) role** on the three personal-data tables.
- Inserts go only through the server route using the **service role key**, which lives in a module marked `import "server-only"` and never in a `NEXT_PUBLIC_` variable.
- Public content tables (`events`, `service_times`, `programs`) get a read-only policy limited to published rows. No public insert, update or delete.
- Storage: only the PDF bucket is public. Any bucket for uploads or exports is private.
- **Admin policies** must check `auth.uid()` against an `admins` table or a role in **`app_metadata`**. **Never use `user_metadata` for permissions**, because users can edit it themselves.

```sql
alter table listener_requests enable row level security;
alter table messages           enable row level security;
alter table download_leads     enable row level security;
-- no policies for anon = no public access.

alter table events enable row level security;
create policy "public read published events" on events
  for select to anon, authenticated using (is_published = true);
```

**Verify:** in the Supabase dashboard run the Security Advisor and the "RLS disabled" checks, then test with the anon key (`curl` against `/rest/v1/listener_requests`). It must return an empty list or an error, never rows.

### 2.3 HIGH – Admin area (Phase 7, planned)
- **Do not rely on `middleware.ts` alone.** Check the session in **every** server component, route handler and server action that touches admin data.
- On the server use `supabase.auth.getUser()` (verifies the token with Supabase), **not** `getSession()` (reads cookies without verification).
- Magic-link login with an allow-list of admin email addresses, no public sign-ups (disable sign-ups in Supabase Auth settings).
- Require 2FA for admin Supabase accounts. Log admin actions (who marked a request "aired").
- Escape or render user text as plain text in the admin screens. Never use `dangerouslySetInnerHTML` for listener messages.

### 2.4 HIGH – Account takeover (the most likely real-world attack on a small organization)
Enable **two-factor authentication** and use a password manager for: GitHub, Vercel, Supabase, the domain registrar and DNS, RadioJar, Resend (or email provider), Upstash, the Facebook page and the Google account that owns them. Give each person their own login and remove former helpers. Keep recovery codes offline. On GitHub, protect `main` (pull request and passing checks before merge). On Vercel, enable **Deployment Protection** for preview deployments and keep Production and Preview environment variables separate.

### 2.5 MEDIUM – Security headers and CSP
Add headers in `next.config.ts` (start with CSP in **report-only** mode, test every page, then enforce). Fonts come from `next/font` (self-hosted), so no Google Fonts domain is needed. Adjust if a map, analytics or Turnstile is added.

```ts
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com", // tighten with nonces later
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self' https://stream.radiojar.com",
  "connect-src 'self'",
  "frame-src https://challenges.cloudflare.com https://www.google.com", // Turnstile, Google Maps embed
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

async headers() {
  return [{ source: "/(.*)", headers: [
    { key: "Content-Security-Policy-Report-Only", value: csp },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  ]}];
}
```

Check the result at securityheaders.com and with the browser console (no blocked-resource errors, no mixed-content warnings).

### 2.6 MEDIUM – Notification emails
- **Escape HTML** in every user value before putting it in an email body, or send plain text.
- Strip carriage returns and line feeds from any value used in a subject or header (prevents header injection).
- Send from a fixed address on your own domain (SPF, DKIM and DMARC configured). Put the visitor's email in `Reply-To` only, never in `From`.
- Do not include private data in the subject.

### 2.7 MEDIUM – Secrets and environment variables
- `.env*` files are in `.gitignore`. Only `.env.example` (names, no values) is committed. Run a secret scan on the whole git history (see section 8).
- Only values that are meant to be public use `NEXT_PUBLIC_` (site URL, stream URL, Supabase URL and anon key). `SUPABASE_SERVICE_ROLE_KEY`, Resend, Upstash and Turnstile secret keys are server-only.
- If a secret was ever committed or pasted somewhere public, **rotate it**, do not just delete it.
- Do not log environment variables, request bodies or full error objects in production.

### 2.8 MEDIUM – Dependencies and framework
- Keep **Next.js, React, Supabase packages and all dependencies on current patched versions.** Web frameworks have had serious vulnerabilities in recent years, including middleware and server-component issues, so update promptly.
- Commit the lockfile. Enable **Dependabot** (or Renovate) and GitHub's dependency alerts. Run `npm audit` in CI and fail the build on high or critical issues you can fix.
- Install only needed packages, and prefer well-known ones. Check any new package before adding it.
- Load no third-party scripts. The Caster.fm widget script is removed in the RadioJar plan. GSAP is bundled from npm.

### 2.9 MEDIUM – Personal data (privacy)
The site collects names, phone numbers, prayer requests and song dedications, which can be sensitive (health, family, faith). For the Philippines, this falls under the **Data Privacy Act of 2012 (RA 10173)**. Confirm the details with a qualified person. Practical steps that apply regardless:
- A short **privacy notice** on the form ("what we collect, why, how long we keep it, who sees it, how to ask for removal") and a **consent checkbox** where contact details are collected.
- Collect only what is needed (name and message; phone only if the visitor wants a call back).
- A **retention rule**, for example delete requests after 90 days, and a way for people to ask for their data to be removed.
- Never read a prayer request on air with a full name or address unless the sender agreed.
- Restrict who can read the admin inbox, and do not paste requests into shared chats.

### 2.10 LOW – Reference files
The uploaded reference HTML files include the Tailwind CDN script, inline scripts, Material Symbols font links and images. **None of these may be copied into the project.** A CSP will block them anyway, and CDN scripts without version pinning are a supply-chain risk. Use the npm-installed Tailwind, `lucide-react` and `next/image` as specified. Keep the reference files in `docs/reference/` only, outside `src` and `public` so they are never served.

### 2.11 LOW – Now-playing route, player and links
- `/api/radio/now-playing` calls a **fixed host** (`www.radiojar.com`) and validates the station ID with a pattern, so there is no server-side request forgery risk. Keep it that way: never build the URL from request parameters.
- Cache the response for about 15 seconds and return an empty object on failure.
- The stream URL must stay **HTTPS** to avoid mixed content. Do not proxy audio through Vercel.
- Render the now-playing title as **plain text** (React escapes it). Never insert it with `dangerouslySetInnerHTML`.
- External links use `target="_blank"` with `rel="noopener noreferrer"`. `tel:` links are safe.
- `localStorage` stores only the volume. Wrap reads and writes in `try/catch`.
- Old Joomla redirects are static entries in `next.config.ts`. Do not add redirects that take a destination from a URL parameter (open-redirect risk).
- The Google Maps iframe (if used) needs `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"` and a `title`. No API keys in client code unless restricted by domain.

---

## 3. Items that are already handled by the plan (keep them)
RLS enabled with no public read on personal tables · inserts only via server routes · service role key never in the browser · Zod validation shared by client and server · honeypot field · HTTPS-only stream · single fixed-host API call · no autoplay · no third-party scripts after leaving Caster · external links with `noopener` · tokens-only styling (no user-controlled CSS).

## 4. Hosting and operations checklist
- [ ] 2FA on GitHub, Vercel, Supabase, domain registrar, RadioJar, email provider, Upstash, Facebook page
- [ ] `main` branch protected; deployments only from `main`; preview deployments protected
- [ ] Production, Preview and Development environment variables separated in Vercel
- [ ] Domain: DNS managed in one place, registrar lock on, auto-renew on, SPF, DKIM and DMARC set for email
- [ ] Supabase: sign-ups disabled, daily backups on (and a tested restore), project paused-protection understood, database password stored in a password manager
- [ ] Alerts: Vercel and Supabase usage and error alerts to a monitored email address; uptime check on `/` and the stream
- [ ] A named person responsible for updates (monthly dependency review) and for incident response (who to call, how to rotate keys)

## 5. Verification commands for Codex (run in the repo root)

```bash
# 1. Dependencies
npm audit --omit=dev
npx npm-check-updates --target minor        # review, do not auto-apply

# 2. Secrets in code and history (install gitleaks or run via docker)
gitleaks detect --source . --log-opts="--all"
grep -rEn "service_role|SUPABASE_SERVICE_ROLE_KEY" src | grep -v "server-only"
grep -rn "NEXT_PUBLIC_" src --include=*.ts --include=*.tsx | grep -Ei "secret|service|private|key"

# 3. Dangerous patterns
grep -rn "dangerouslySetInnerHTML" src
grep -rEn "innerHTML|eval\(|new Function\(" src
grep -rn "http://" src --include=*.ts --include=*.tsx          # no insecure URLs
grep -rEn "cdn\.tailwindcss|cdn\.jsdelivr|unpkg|cloud\.caster\.fm|<script" src public

# 4. API route hygiene
grep -rEn "export async function (POST|PUT|PATCH|DELETE)" src/app/api   # each must validate, rate limit, check Origin
grep -rn "console.log" src/app/api                                       # no PII or secrets in logs

# 5. Build and headers
npm run lint && npm run typecheck && npm run build
curl -sI https://YOUR-DOMAIN | grep -Ei "content-security|strict-transport|x-content-type|referrer|permissions"
```

Expected: no high or critical `npm audit` results that have a fix; no secrets; no `dangerouslySetInnerHTML` (or each use reviewed and justified); no `cloud.caster.fm` references; every mutating API route validates, rate limits and checks the origin.

## 6. Database test (after the tables exist)
Using only the **public anon key**:
```bash
curl "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/listener_requests?select=*" \
  -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY"
```
Repeat for `messages` and `download_leads`. **Every response must be an empty list or a permission error.** A single returned row is a critical failure: fix RLS before launch.

## 7. Launch gate (do not go live until all are true)
- [ ] Section 6 database test passes for every personal-data table
- [ ] Public forms have server validation, shared-store rate limiting, Turnstile and an Origin check
- [ ] CSP has been tested in report-only mode and enforced, and the security headers are present
- [ ] No secrets in the repository or its history; all service keys are server-only
- [ ] `npm audit` is clean of fixable high or critical issues; Next.js and React are on current patched versions
- [ ] 2FA is on for every account in section 2.4
- [ ] The privacy notice, consent checkbox and retention rule are in place
- [ ] Emails escape user input and use a fixed From address with SPF, DKIM and DMARC
- [ ] A backup and restore of Supabase has been tested once

## 8. What is needed for a real code-level audit
Provide any of these (a zip upload is fine), and I will review the actual implementation and update this report:
1. `package.json` and the lockfile
2. `next.config.ts`, `middleware.ts` (if any) and the root `layout.tsx`
3. All files in `src/app/api/` and any server actions
4. The Supabase SQL (tables, RLS policies, storage rules) and `src/lib/supabase/*`
5. The `.env.example` file (never the real `.env.local`)
6. Vercel project settings (screenshots with secrets hidden) and the list of connected accounts

## 9. Open questions for the owner
1. Who administers each account (GitHub, Vercel, Supabase, domain, RadioJar, Facebook), and is 2FA on for all of them?
2. How long should listener requests be kept before they are deleted?
3. Will staff need an admin screen (Phase 7)? If yes, who is allowed in, and how many people?
4. Are song dedications and prayer requests ever read on air with names? If so, add a consent line to the form.
5. Who gets the alert if the site or the stream goes down?
