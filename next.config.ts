import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  // Gallery uploads use a Server Action; 5 MB images plus multipart overhead.
  experimental: {
    serverActions: { bodySizeLimit: "6mb" },
  },
  images: {
    remotePatterns: (() => {
      const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
      if (!raw) return [];
      try {
        return [{ protocol: "https", hostname: new URL(raw).hostname, pathname: "/storage/v1/object/public/**" }];
      } catch {
        return [];
      }
    })(),
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

// Sentry source-map upload only runs when a build token is supplied.
// Runtime error capture is enabled independently by NEXT_PUBLIC_SENTRY_DSN.
const sentryEnabled = Boolean(process.env.SENTRY_AUTH_TOKEN);

export default sentryEnabled
  ? withSentryConfig(nextConfig, {
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      silent: true,
      widenClientFileUpload: false,
    })
  : nextConfig;
