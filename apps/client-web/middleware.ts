import { NextRequest, NextResponse } from "next/server";

import {
  CLIENT_ROLES,
  DEFAULT_CLIENT_ROLE,
  clientDashboardPermissions,
  type ClientDashboardSection,
  type ClientRole
} from "@openroute/types";

const SESSION_COOKIE = "openroute-client-session";
const ROLE_COOKIE = "openroute-client-role";

const dashboardOrder: ClientDashboardSection[] = [
  "overview",
  "api-keys",
  "credits",
  "billing",
  "usage",
  "logs",
  "presets",
  "routing",
  "playground",
  "models",
  "providers",
  "team",
  "settings",
  "privacy",
  "webhooks"
];

function getClientRole(request: NextRequest): ClientRole {
  const storedRole = request.cookies.get(ROLE_COOKIE)?.value;

  if (storedRole && CLIENT_ROLES.includes(storedRole as ClientRole)) {
    return storedRole as ClientRole;
  }

  return DEFAULT_CLIENT_ROLE;
}

function getFirstAllowedDashboardPath(role: ClientRole) {
  const section = dashboardOrder.find((item) => clientDashboardPermissions[item].includes(role)) ?? "overview";
  return `/dashboard/${section}`;
}

function getDashboardSection(pathname: string): ClientDashboardSection | null {
  const section = pathname.split("/")[2] ?? "overview";

  if (section in clientDashboardPermissions) {
    return section as ClientDashboardSection;
  }

  return pathname === "/dashboard" ? "overview" : null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.has(SESSION_COOKIE);

  if (pathname === "/login" || pathname === "/signup") {
    if (hasSession) {
      const role = getClientRole(request);
      return NextResponse.redirect(new URL(getFirstAllowedDashboardPath(role), request.url));
    }

    return NextResponse.next();
  }

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  if (!hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const role = getClientRole(request);
  const section = getDashboardSection(pathname);

  if (section && !clientDashboardPermissions[section].includes(role)) {
    return NextResponse.redirect(new URL(getFirstAllowedDashboardPath(role), request.url));
  }

  if (pathname === "/dashboard") {
    return NextResponse.redirect(new URL(getFirstAllowedDashboardPath(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*", "/login", "/signup"]
};
