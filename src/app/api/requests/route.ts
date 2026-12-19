import { z } from "zod";
import { database, rateLimited } from "@/lib/server-submissions";

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  type: z.enum(["prayer", "dedication", "greeting"]),
  message: z.string().trim().min(1).max(600),
  website: z.literal("").optional(),
});
function failure(error: string, status: number) {
  return Response.json({ error }, { status });
}
async function notify(data: z.infer<typeof schema>) {
  const {
    CONTACT_NOTIFY_EMAIL: to,
    RESEND_API_KEY: key,
    RESEND_FROM_EMAIL: from,
  } = process.env;
  if (!to || !key || !from) {
    console.warn("Studio email is not configured");
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to,
      from,
      subject: "Anchor Radio listener request · " + data.type,
      text: data.name + "\n\n" + data.message,
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok)
    console.error("Studio notification failed", response.status);
}
export async function POST(request: Request) {
  if (rateLimited(request))
    return failure("Too many requests. Please try again in a minute.", 429);
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return failure(
      "Enter your name (1–80 characters), a request type and a message (1–600 characters).",
      400,
    );
  const unavailable = () =>
    failure(
      "Requests are temporarily unavailable. Please call the studio.",
      503,
    );
  try {
    const db = database();
    if (!db) return unavailable();
    const { name, type, message } = parsed.data;
    const { error } = await db
      .from("listener_requests")
      .insert({ name, type, message });
    if (error) return unavailable();
    await notify(parsed.data).catch(() =>
      console.error("Studio notification failed"),
    );
    return Response.json({ success: true }, { status: 201 });
  } catch {
    return unavailable();
  }
}
