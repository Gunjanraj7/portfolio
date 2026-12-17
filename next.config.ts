import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// Hardening headers for every route. The CSP leaves scripts alone on
// purpose: a nonce-based script policy forces dynamic rendering, and this
// site is fully static. What it does set blocks framing (clickjacking),
// <base> hijacking, plugins and off-site form posts.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    // Stamped once per build; shown in the footer as "last updated".
    BUILD_DATE: new Date().toISOString().slice(0, 10),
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

// Case files are .mdx, loaded by dynamic import in /cases/[slug].
const withMDX = createMDX({});

export default withMDX(nextConfig);
