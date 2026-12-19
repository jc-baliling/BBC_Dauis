import { submit } from "@/lib/server-submissions";

export function POST(request: Request) {
  return submit(request, "requests");
}
