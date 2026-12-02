import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * F19: canonical host enforcement.
 * www.explainerace.com serves a byte-identical copy of the apex, which
 * splits ranking signals (GSC already shows www-variant impressions).
 * Hostinger cannot do this redirect (its Redirects tool refuses
 * same-host destinations, the www subdomain is reserved, and there is
 * no .htaccess layer on the Node.js app), so it lives here instead:
 * every www request 301-redirects to the apex with path + query intact.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const hostname = host.split(":")[0].toLowerCase();
  if (hostname === "www.explainerace.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "explainerace.com";
    // Hostinger's Node upstream runs on :3000; without clearing the port
    // the redirect leaks it (https://explainerace.com:3000/...).
    url.port = "";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
