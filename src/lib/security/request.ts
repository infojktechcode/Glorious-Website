import "server-only";
import { headers } from "next/headers";

/**
 * Defense in depth for state-changing requests. Next.js Server Actions already
 * verify origin; this also protects Route Handlers and makes the rule explicit.
 */
export async function assertSameOrigin(): Promise<void> {
  const headerList = await headers();
  const origin = headerList.get("origin");
  const host = headerList.get("host");
  const forwardedHost = headerList.get("x-forwarded-host");

  if (!origin) {
    throw new Error("Request rejected: missing Origin header");
  }

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new Error("Request rejected: invalid Origin header");
  }

  const allowedHosts = new Set(
    [host, forwardedHost, new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").host]
      .filter((value): value is string => Boolean(value)),
  );

  if (!allowedHosts.has(originHost)) {
    throw new Error("Request rejected: cross-origin mutation");
  }
}
