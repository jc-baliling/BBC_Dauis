function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 512) || null : null;
}

export async function GET() {
  const station = process.env.RADIOJAR_STATION_ID;
  const empty = { title: null, artist: null };
  if (!station || !/^[a-z0-9]+$/i.test(station)) return Response.json(empty);
  try {
    const response = await fetch(
      `https://www.radiojar.com/api/stations/${station}/now_playing/`,
      { next: { revalidate: 15 }, signal: AbortSignal.timeout(5000), redirect: "error" },
    );
    if (!response.ok) return Response.json(empty);
    const data = await response.json();
    return Response.json({
      title: clean(data.title),
      artist: clean(data.artist),
      show: clean(data.show?.title ?? data.show?.name ?? data.show),
      program: clean(data.program?.title ?? data.program?.name ?? data.program),
      image: clean(data.image || data.thumb),
    }, { headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" } });
  } catch {
    return Response.json(empty);
  }
}
