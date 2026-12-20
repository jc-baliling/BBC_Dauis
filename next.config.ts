import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com" + (dev ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  // The public stream redirects to rotating Radiojar edge hosts.
  "media-src 'self' https://*.radiojar.com",
  "connect-src 'self'" + (dev ? " ws: wss:" : ""),
  "frame-src https://challenges.cloudflare.com https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  // Radiojar can redirect HTTPS playback to an HTTP edge even on localhost.
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: process.env.CSP_REPORT_ONLY === "1" ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy", value: csp },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      ],
    }];
  },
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
