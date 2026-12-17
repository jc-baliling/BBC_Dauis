import { contactSchema } from "@/src/content/schemas";
import { database, rateLimited } from "@/lib/server-submissions";
export async function POST(request: Request) {
  if (rateLimited(request)) return Response.json({ error: "Please try again later." }, { status: 429 });
  let parsed; try { parsed = contactSchema.safeParse(await request.json()); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  if (!parsed?.success) return Response.json({ error: "Please check the form fields." }, { status: 400 });
  if (parsed.data.website) return Response.json({ ok: true });
  const supabase = database(); if (!supabase) return Response.json({ error: "Message service is not configured yet." }, { status: 503 });
  const { name, phone, email, type, body } = parsed.data;
  const { error } = await supabase.from("messages").insert({ name, phone: phone || null, email: email || null, type, body });
  if (error) return Response.json({ error: "Unable to send your message right now." }, { status: 500 });
  return Response.json({ ok: true });
}
