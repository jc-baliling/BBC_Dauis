# Security rollout

The application changes are local. Deploy the database changes before the application. Submissions fail closed if verification or the shared limiter is unavailable.

## Database

1. Back up the project. Test restore and migrations in staging first. Apply the migrations in supabase/migrations in filename order. Enable Supabase Cron (pg_cron) and check any existing programs table has an is_published column.
2. Run supabase/checks/submission_security.sql, review Security Advisor and confirm the cleanup job succeeds after its first scheduled run. Check anonymous access in staging with synthetic data. Review storage policies and keep uploads and exports private. The application serves its PDF locally and creates no buckets.
3. The cleanup job runs every 15 minutes. It removes limiter entries older than one hour and new consented submissions older than 90 days. Agree the retention period with the owner before enabling it. Review older records without consent timestamps separately. Handle deletion requests through the published contact number, verifying identity privately. Restrict dashboard access and never broadcast identifying details.

## Application settings

Configure each environment separately using .env.example. Keep secrets in local or deployment settings. Rebuild after changes to public settings.

- NEXT_PUBLIC_SITE_URL must be the exact HTTPS site origin, without a path. Use http://localhost:3000 for local development. For Vercel preview URLs, omit the site setting to use the deployment URL and allow its hostname in Turnstile.
- Set NEXT_PUBLIC_SUPABASE_URL and server-only SUPABASE_SERVICE_ROLE_KEY. The application uses Vercel's client IP header and stores only keyed hashes. Outside Vercel the limiter shares one bucket per endpoint until a trusted ingress is configured.
- Set NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY for a Cloudflare Turnstile widget restricted to the site hostnames. Check both contact and requests actions. Use separate test credentials in development.
- Set CONTACT_NOTIFY_EMAIL, RESEND_API_KEY and RESEND_FROM_EMAIL for optional email alerts. Verify the sending domain and SPF, DKIM and DMARC. Alerts contain no submitted text. Staff review requests in the restricted dashboard. At most ten alerts are sent per rolling hour. Additional requests remain in the database.
- Set NEXT_PUBLIC_RADIO_STREAM_URL and RADIOJAR_STATION_ID as documented in RADIOJAR_PLAYER_IMPLEMENTATION.md. Supply public/downloads/your-new-life-in-christ.pdf before enabling downloads.
- CSP_REPORT_ONLY=1 is for a staging build while reviewing policy changes. Leave unset for enforcement. Confirm all subdomains support HTTPS before deploying the long-lived HSTS setting.
- Run node --test tests/submissions.test.mjs, npm audit --omit=dev, npm run lint, npm run typecheck and npm run build. Test successful and failed submissions with synthetic content in staging, including retries, alerts and the private download option.

## Account controls

Complete sections 4 and 7 of SECURITY_AUDIT.md with account owners, including MFA, protected branches and previews, dependency alerts, backups, DNS, monitoring and incident contacts. Disable public signups if unused. No admin area is implemented. Any future admin routes must verify the user and server-managed privileges at every protected operation.
