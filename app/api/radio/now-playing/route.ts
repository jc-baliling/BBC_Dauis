import { cacheLife } from "next/cache";
import { connection } from "next/server";

async function getStatus(endpoint: string) {
  "use cache";
  cacheLife({ stale: 15, revalidate: 15, expire: 60 });
  const fallback = { title: "Anchor Radio 106.9FM", isLive: false };
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return fallback;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object") return fallback;
    const raw = data as Record<string, unknown>;
    const title = [raw.title, raw.song, raw.track, raw.now_playing].find((value): value is string => typeof value === "string" && value.trim().length > 0);
    return { title: title?.trim() || fallback.title, isLive: Boolean(raw.isLive ?? raw.is_live ?? raw.live) };
  } catch { return fallback; }
}

export async function GET() { await connection(); const endpoint = process.env.RADIO_STATUS_URL; const status = endpoint ? await getStatus(endpoint) : { title: "Anchor Radio 106.9FM", isLive: false }; return Response.json(status); }
