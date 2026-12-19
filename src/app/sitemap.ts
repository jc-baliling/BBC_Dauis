import { featureFlags } from "@/src/content/flags";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null);
  if (!base) return [];
  return [
    "",
    "/lineup",
    "/tune-in",
    "/requests",
    "/about",
    ...(featureFlags.stations ? ["/stations"] : []),
    "/church",
    "/church/visit",
    "/church/location",
    "/church/contact",
    "/church/beliefs",
    "/church/gospel",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
