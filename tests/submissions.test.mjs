import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

// Resolve the two Next-specific imports when running directly in Node.
registerHooks({
  resolve(id, context, next) {
    if (id === "server-only") return { shortCircuit: true, url: "data:text/javascript,export{}" };
    if (id === "@/src/content/schemas")
      return { shortCircuit: true, url: new URL("../src/content/schemas.ts", import.meta.url).href };
    return next(id, context);
  },
});
const { submit } = await import("../lib/server-submissions.ts");
const origin = "https://station.example";
Object.assign(process.env, {
  NEXT_PUBLIC_SITE_URL: origin, NEXT_PUBLIC_SUPABASE_URL: "https://db.example",
  SUPABASE_SERVICE_ROLE_KEY: "test-only", TURNSTILE_SECRET_KEY: "fixture",
  RESEND_API_KEY: "fixture", RESEND_FROM_EMAIL: "from@example.com",
  CONTACT_NOTIFY_EMAIL: "studio@example.com",
});
const contact = { name: "Listener", type: "message", body: "Hello", token: "fixture", consent: true };
const listener = { name: "Listener", type: "prayer", message: "Private note", token: "fixture", consent: true };

function post(endpoint, body, headers = {}) {
  return submit(new Request(origin + "/api/" + endpoint, {
    method: "POST", headers: { origin, "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }), endpoint);
}

test("invalid submissions stop before external calls", async t => {
  const network = t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected network"); });
  for (const [body, code, headers] of [
    [contact, 403, { origin: "https://other.example" }],
    [contact, 403, { origin: "" }],
    [contact, 415, { "content-type": "text/plain" }],
    ["{", 400], ["x".repeat(10241), 413],
    [{ ...contact, extra: true }, 400], [{ ...contact, consent: false }, 400],
    [{ ...contact, name: "A".repeat(81) }, 400], [{ ...contact, website: "spam" }, 400],
    [{ ...contact, body: "A".repeat(601) }, 400], [{ ...contact, phone: "not a phone" }, 400],
    [{ ...contact, token: "" }, 400], [{ ...contact, type: "other" }, 400],
  ]) assert.equal((await post("contact", body, headers)).status, code);
  assert.equal((await post("download", { name: "Test" })).status, 400);
  assert.equal((await post("requests", { ...listener, consent: false })).status, 400);
  assert.equal(network.mock.callCount(), 0);
});

test("shared quotas, Turnstile binding, minimal inserts and private notifications", async t => {
  const writes = [], emails = [];
  let allow = true, notify = true, action = "contact", hostname = "station.example";
  t.mock.method(globalThis, "fetch", async (url, init) => {
    const path = new URL(url).pathname;
    if (path.endsWith("take_submission_slot")) {
      const params = JSON.parse(init.body);
      return Response.json(params.p_scope === "notification" ? notify : allow);
    }
    if (path.endsWith("siteverify")) return Response.json({ success: true, hostname, action });
    if (path.endsWith("/emails")) emails.push(init.body);
    else writes.push([path, JSON.parse(init.body)]);
    return Response.json({});
  });
  assert.equal((await post("requests", listener)).status, 403);
  hostname = "elsewhere.example";
  assert.equal((await post("contact", contact)).status, 403);
  hostname = "station.example";
  allow = false;
  assert.equal((await post("contact", contact)).status, 429);
  assert.equal(writes.length, 0);
  allow = true;
  assert.equal((await post("contact", contact)).status, 200);
  assert.equal((await post("download", { phone: "0929-571-3692", consent: true })).status, 200);
  action = "requests";
  assert.equal((await post("requests", listener)).status, 201);
  notify = false;
  assert.equal((await post("requests", listener)).status, 201);
  assert.equal(emails.length, 1);
  assert.doesNotMatch(emails[0], /Private note|Listener/);
  assert.equal(writes.length, 4);
  for (const [, row] of writes) {
    assert.ok(row.consented_at);
    assert.ok(!("token" in row) && !("website" in row));
  }
});
