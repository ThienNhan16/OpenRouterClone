import { NextRequest, NextResponse } from "next/server";

import {
  ADMIN_ROLES,
  DEFAULT_ADMIN_ROLE,
  adminConsolePermissions,
  type AdminConsoleSection,
  type AdminRole
} from "@openroute/types";

const SESSION_COOKIE = "openroute-admin-session";
const ROLE_COOKIE = "openroute-admin-role";

const adminOrder: AdminConsoleSection[] = [
  "overview",
  "users",
  "organizations",
  "roles",
  "providers",
  "models",
  "model-mappings",
  "pricing",
  "credits",
  "payments",
  "usage",
  "requests",
  "incidents",
  "audit-logs",
  "content",
  "announcements",
  "feature-flags",
  "settings"
];

function getAdminRole(request: NextRequest): AdminRole {
  const storedRole = request.cookies.get(ROLE_COOKIE)?.value;

  if (storedRole && ADMIN_ROLES.includes(storedRole as AdminRole)) {
    return storedRole as AdminRole;
  }

  return DEFAULT_ADMIN_ROLE;
}

function getFirstAllowedAdminPath(role: AdminRole) {
  const section = adminOrder.find((item) => adminConsolePermissions[item].includes(role)) ?? "overview";
  return `/admin/${section}`;
}

function getAdminSection(pathname: string): AdminConsoleSection | null {
  if (pathname === "/admin") {
    return "overview";
  }

  const section = pathname.split("/")[2];
  if (!section) {
    return null;
  }

  if (section in adminConsolePermissions) {
    return section as AdminConsoleSection;
  }

  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.has(SESSION_COOKIE);

  if (pathname === "/admin/login") {
    if (hasSession) {
      const role = getAdminRole(request);
      return NextResponse.redirect(new URL(getFirstAllowedAdminPath(role), request.url));
    }

    return NextResponse.next();
  }

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  if (!hasSession) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const role = getAdminRole(request);
  const section = getAdminSection(pathname);

  if (section && !adminConsolePermissions[section].includes(role)) {
    return NextResponse.redirect(new URL(getFirstAllowedAdminPath(role), request.url));
  }

  if (pathname === "/admin") {
    return NextResponse.redirect(new URL(getFirstAllowedAdminPath(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"]
};
