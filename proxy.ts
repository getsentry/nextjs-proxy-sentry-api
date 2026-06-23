// In Next.js 16 the proxy runs as its own Node serverless function. Under
// Turbopack, @sentry/nextjs does not auto-instrument proxy.ts, so Sentry is
// never initialized in this isolate and metrics/logs become no-ops in prod.
// Importing the server config here runs Sentry.init in the proxy's runtime.
import "./sentry.server.config";
import * as Sentry from "@sentry/nextjs";
import { type NextFetchEvent, type NextRequest, NextResponse } from "next/server";

// Simple route classification so the metric carries a useful dimension.
const staticRoutes = ["/about"];
const dynamicRoutes = ["/dashboard", "/products"];

function getRouteType(path: string): string {
  if (path === "/") return "home";
  if (staticRoutes.some((r) => path.startsWith(r))) return "static";
  if (dynamicRoutes.some((r) => path.startsWith(r))) return "dynamic";
  return "other";
}

export default function proxy(req: NextRequest, event: NextFetchEvent) {
  const path = req.nextUrl.pathname;
  const routeType = getRouteType(path);

  // Emit a pageload metric for every navigation that hits the proxy.
  Sentry.metrics.count("page.view", 1, {
    attributes: {
      path,
      route_type: routeType,
    },
  });

  Sentry.logger.info("Proxy handled pageload", {
    action: "proxy.pageload",
    path,
    route_type: routeType,
  });

  // Flush so metrics/logs are delivered in the short-lived edge runtime.
  event.waitUntil(Sentry.flush());
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|monitoring|.*\\.png$|.*\\.svg$|.*\\.ico$).*)"],
};
