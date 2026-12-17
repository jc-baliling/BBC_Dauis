import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() { return [
    { source: "/onboarding", destination: "/", permanent: true },
    { source: "/index.php/service-times", destination: "/visit", permanent: true },
    { source: "/index.php/our-location", destination: "/location", permanent: true },
    { source: "/index.php/contact-us", destination: "/contact", permanent: true },
    { source: "/index.php/statement-of-faith", destination: "/beliefs", permanent: true },
    { source: "/index.php/gods-simple-plan-of-salvation", destination: "/gospel", permanent: true },
  ]; },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
