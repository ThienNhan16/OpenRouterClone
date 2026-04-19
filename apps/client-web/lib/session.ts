import { dashboardNav } from "@openroute/config";
import {
  CLIENT_ROLES,
  DEFAULT_CLIENT_ROLE,
  hasClientDashboardAccess,
  type ClientDashboardSection,
  type ClientRole
} from "@openroute/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "openroute-client-session";
const ROLE_COOKIE = "openroute-client-role";

export function hasClientSession() {
  return cookies().has(SESSION_COOKIE);
}

export function getClientRole(): ClientRole {
  const storedRole = cookies().get(ROLE_COOKIE)?.value;

  if (storedRole && CLIENT_ROLES.includes(storedRole as ClientRole)) {
    return storedRole as ClientRole;
  }

  return DEFAULT_CLIENT_ROLE;
}

export function getFirstAllowedClientPath(role: ClientRole) {
  return dashboardNav.find((item) => !item.allowedRoles || item.allowedRoles.includes(role))?.href ?? "/dashboard/overview";
}

export function assertClientAccess(section: ClientDashboardSection) {
  if (!hasClientSession()) {
    redirect("/login");
  }

  const role = getClientRole();

  if (!hasClientDashboardAccess(role, section)) {
    redirect(getFirstAllowedClientPath(role));
  }

  return role;
}
