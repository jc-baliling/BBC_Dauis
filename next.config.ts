import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      ...["visit", "location", "beliefs", "contact", "gospel"].map((path) => ({
        source: "/" + path,
        destination: "/church/" + path,
        permanent: true,
      })),
      ...[
        "/church-history",
        "/church/history",
        "/history",
        "/index.php/church-history",
        "/index.php/our-history",
      ].map((source) => ({ source, destination: "/about", permanent: true })),
      { source: "/listen", destination: "/", permanent: true },
      { source: "/onboarding", destination: "/church", permanent: true },
      {
        source: "/index.php/service-times",
        destination: "/church/visit",
        permanent: true,
      },
      {
        source: "/index.php/our-location",
        destination: "/church/location",
        permanent: true,
      },
      {
        source: "/index.php/contact-us",
        destination: "/church/contact",
        permanent: true,
      },
      {
        source: "/index.php/statement-of-faith",
        destination: "/church/beliefs",
        permanent: true,
      },
      {
        source: "/index.php/gods-simple-plan-of-salvation",
        destination: "/church/gospel",
        permanent: true,
      },
    ];
  },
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
