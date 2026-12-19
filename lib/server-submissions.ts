import "server-only";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { submissions } from "@/src/content/schemas";

type Endpoint = keyof typeof submissions;
const limit = 10 * 1024;
const failure = (status: number, error: string) => Response.json({ error }, { status });
const unavailable = () => failure(503, "Service temporarily unavailable. Please try again later.");

async function readBody(request: Request) {
  if (!request.body) return null;
  if (Number(request.headers.get("content-length")) > limit) return undefined;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(limit);
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > limit) {
        void reader.cancel().catch(() => {});
        return undefined;
      }
      bytes.set(value, size);
      size += value.length;
    }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function siteOrigin() {
  const site = process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL && "https://" + process.env.VERCEL_URL) ||
    (process.env.NODE_ENV === "development" && "http://localhost:3000");
  if (!site) return null;
  const url = new URL(site);
  return url.protocol === "https:" || url.hostname === "localhost" ? url : null;
}

async function allowed(db: SupabaseClient, scope: string, bucket: string) {
  const { data, error } = await db.rpc("take_submission_slot", {
    p_scope: scope, p_bucket: bucket,
  });
  if (error || typeof data !== "boolean") throw new Error("Limiter unavailable");
  return data;
}

async function verify(token: string, action: string, hostname: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) throw new Error("Verification unavailable");
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(5000),
    redirect: "error",
  });
  if (!response.ok) throw new Error("Verification unavailable");
  const result = await response.json();
  return result.success === true && result.hostname === hostname && result.action === action;
}

async function notify(db: SupabaseClient) {
  const { CONTACT_NOTIFY_EMAIL: to, RESEND_API_KEY: key, RESEND_FROM_EMAIL: from } = process.env;
  if (!to || !key || !from || /[\r\n]/.test(to + from)) return;
  if (!(await allowed(db, "notification", "studio"))) return;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      to, from, subject: "New Anchor Radio listener request",
      text: "A listener request is ready for review in the private Supabase dashboard.",
    }),
    signal: AbortSignal.timeout(5000),
    redirect: "error",
  });
  if (!response.ok) throw new Error("Notification unavailable");
}

export async function submit(request: Request, endpoint: Endpoint) {
  try {
    const site = siteOrigin();
    if (!site) return unavailable();
    if (request.headers.get("origin") !== site.origin) return failure(403, "Forbidden.");
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
      return failure(415, "Expected JSON.");
    const body: unknown = await readBody(request);
    if (body === undefined) return failure(413, "Request too large.");
    const parsed = submissions[endpoint].safeParse(body);
    if (!parsed.success) return failure(400, "Please check the fields and consent.");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return unavailable();
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    // Only trust the platform-owned forwarding header. Other hosts share a conservative bucket.
    const ip = process.env.VERCEL === "1"
      ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() : null;
    const bucket = createHmac("sha256", key).update("submission:" + (ip && isIP(ip) ? ip : "shared")).digest("hex");
    if (!(await allowed(db, endpoint, bucket))) return failure(429, "Too many attempts. Try again in 10 minutes.");

    const data = parsed.data;
    if (data.kind !== "download" && !(await verify(data.token, endpoint, site.hostname)))
      return failure(403, "Verification failed. Please try again.");
    const consented_at = new Date().toISOString();
    if (data.kind === "requests") {
      const { name, type, message } = data;
      const { error } = await db.from("listener_requests").insert({ name, type, message, consented_at });
      if (error) return unavailable();
      await notify(db).catch(() => console.warn("Studio notification unavailable"));
      return Response.json({ success: true }, { status: 201 });
    }
    if (data.kind === "contact") {
      const { name, phone, email, type, body } = data;
      const { error } = await db.from("messages").insert({
        name, phone: phone || null, email: email || null, type, body, consented_at,
      });
      if (error) return unavailable();
      return Response.json({ ok: true });
    }
    const { error } = await db.from("download_leads").insert({
      name: data.name || null, phone: data.phone || null, consented_at,
    });
    if (error) return unavailable();
    return Response.json({ ok: true, downloadUrl: "/downloads/your-new-life-in-christ.pdf" });
  } catch {
    return unavailable();
  }
}
