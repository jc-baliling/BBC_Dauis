import { siteUrl } from "@/src/content/site";
import { featureFlags } from "@/src/content/flags";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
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
    url: new URL(path || "/", siteUrl).href,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
