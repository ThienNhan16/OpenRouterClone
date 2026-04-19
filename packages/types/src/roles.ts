export const CLIENT_ROLES = ["user", "org_member", "org_admin", "billing_admin"] as const;
export type ClientRole = (typeof CLIENT_ROLES)[number];

export const ADMIN_ROLES = ["support_admin", "ops_admin", "finance_admin", "content_admin", "super_admin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export type AppRole = ClientRole | AdminRole;

export const DEFAULT_CLIENT_ROLE: ClientRole = "org_admin";
export const DEFAULT_ADMIN_ROLE: AdminRole = "super_admin";

export const CLIENT_ROLE_LABELS: Record<ClientRole, string> = {
  user: "User",
  org_member: "Org Member",
  org_admin: "Org Admin",
  billing_admin: "Billing Admin"
};

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  support_admin: "Support Admin",
  ops_admin: "Ops Admin",
  finance_admin: "Finance Admin",
  content_admin: "Content Admin",
  super_admin: "Super Admin"
};

export type ClientDashboardSection =
  | "overview"
  | "api-keys"
  | "credits"
  | "billing"
  | "usage"
  | "activity"
  | "logs"
  | "presets"
  | "routing"
  | "playground"
  | "models"
  | "providers"
  | "team"
  | "settings"
  | "privacy"
  | "observability"
  | "webhooks"
  | "guardrails"
  | "management-keys";

export type AdminConsoleSection =
  | "overview"
  | "users"
  | "organizations"
  | "roles"
  | "providers"
  | "models"
  | "model-mappings"
  | "pricing"
  | "credits"
  | "payments"
  | "usage"
  | "requests"
  | "incidents"
  | "audit-logs"
  | "content"
  | "announcements"
  | "feature-flags"
  | "settings";

export const clientDashboardPermissions: Record<ClientDashboardSection, readonly ClientRole[]> = {
  overview: CLIENT_ROLES,
  "api-keys": CLIENT_ROLES,
  credits: ["user", "org_member", "org_admin", "billing_admin"],
  billing: ["org_admin", "billing_admin"],
  usage: CLIENT_ROLES,
  activity: CLIENT_ROLES,
  logs: CLIENT_ROLES,
  presets: ["user", "org_member", "org_admin"],
  routing: ["org_member", "org_admin"],
  playground: CLIENT_ROLES,
  models: CLIENT_ROLES,
  providers: ["org_admin"],
  team: ["org_admin"],
  settings: ["org_admin", "billing_admin"],
  privacy: ["org_admin"],
  observability: ["org_admin"],
  webhooks: ["org_admin"],
  guardrails: ["org_admin"],
  "management-keys": ["org_admin"]
};

export const adminConsolePermissions: Record<AdminConsoleSection, readonly AdminRole[]> = {
  overview: ADMIN_ROLES,
  users: ["support_admin", "ops_admin", "super_admin"],
  organizations: ["support_admin", "ops_admin", "finance_admin", "super_admin"],
  roles: ["super_admin"],
  providers: ["ops_admin", "super_admin"],
  models: ["ops_admin", "super_admin"],
  "model-mappings": ["ops_admin", "super_admin"],
  pricing: ["finance_admin", "super_admin"],
  credits: ["finance_admin", "super_admin"],
  payments: ["finance_admin", "super_admin"],
  usage: ["ops_admin", "super_admin"],
  requests: ["support_admin", "ops_admin", "super_admin"],
  incidents: ["ops_admin", "super_admin"],
  "audit-logs": ["support_admin", "ops_admin", "finance_admin", "content_admin", "super_admin"],
  content: ["content_admin", "super_admin"],
  announcements: ["content_admin", "ops_admin", "super_admin"],
  "feature-flags": ["ops_admin", "super_admin"],
  settings: ["super_admin"]
};

export function hasClientDashboardAccess(role: ClientRole, section: ClientDashboardSection) {
  return clientDashboardPermissions[section].includes(role);
}

export function hasAdminConsoleAccess(role: AdminRole, section: AdminConsoleSection) {
  return adminConsolePermissions[section].includes(role);
}
