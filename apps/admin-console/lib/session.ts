import { adminNav } from "@openroute/config";
import {
  ADMIN_ROLES,
  DEFAULT_ADMIN_ROLE,
  hasAdminConsoleAccess,
  type AdminConsoleSection,
  type AdminRole
} from "@openroute/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "openroute-admin-session";
const ROLE_COOKIE = "openroute-admin-role";

export function hasAdminSession() {
  return cookies().has(SESSION_COOKIE);
}

export function getAdminRole(): AdminRole {
  const storedRole = cookies().get(ROLE_COOKIE)?.value;

  if (storedRole && ADMIN_ROLES.includes(storedRole as AdminRole)) {
    return storedRole as AdminRole;
  }

  return DEFAULT_ADMIN_ROLE;
}

export function getFirstAllowedAdminPath(role: AdminRole) {
  return adminNav.find((item) => !item.allowedRoles || item.allowedRoles.includes(role))?.href ?? "/admin/overview";
}

export function assertAdminAccess(section: AdminConsoleSection) {
  if (!hasAdminSession()) {
    redirect("/admin/login");
  }

  const role = getAdminRole();

  if (!hasAdminConsoleAccess(role, section)) {
    redirect(getFirstAllowedAdminPath(role));
  }

  return role;
}
