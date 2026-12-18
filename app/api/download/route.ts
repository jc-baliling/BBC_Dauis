import { downloadSchema } from "@/src/content/schemas";
import { database, rateLimited } from "@/lib/server-submissions";
export async function POST(request: Request) {
  if (rateLimited(request)) return Response.json({ error: "Please try again later." }, { status: 429 });
  let parsed; try { parsed = downloadSchema.safeParse(await request.json()); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  if (!parsed?.success) return Response.json({ error: "Please check the form fields." }, { status: 400 });
  if (parsed.data.website) return Response.json({ ok: true });
  if (parsed.data.name || parsed.data.phone) {
    const supabase = database(); if (!supabase) return Response.json({ error: "Download service is not configured yet." }, { status: 503 });
    const { error } = await supabase.from("download_leads").insert({ name: parsed.data.name || null, phone: parsed.data.phone || null });
    if (error) return Response.json({ error: "Unable to process the download right now." }, { status: 500 });
  }
  return Response.json({ ok: true, downloadUrl: "/downloads/your-new-life-in-christ.pdf" });
}
export async function GET(request:Request) { return Response.redirect(new URL("/downloads/your-new-life-in-christ.pdf",request.url)); }
