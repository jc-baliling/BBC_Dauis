import { submit } from "@/lib/server-submissions";

export function POST(request: Request) {
  return submit(request, "download");
}

export function GET() {
  return new Response(null, { status: 307, headers: { Location: "/downloads/your-new-life-in-christ.pdf" } });
}
