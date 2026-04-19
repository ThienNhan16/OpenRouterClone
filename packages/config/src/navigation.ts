import {
  adminConsolePermissions,
  clientDashboardPermissions,
  type NavItem
} from "@openroute/types";

export const marketingNav: NavItem[] = [
  { href: "/chat", label: "Chat" },
  { href: "/rankings", label: "Rankings" },
  { href: "/apps", label: "Apps" },
  { href: "/models", label: "Models" },
  { href: "/providers", label: "Providers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/enterprise", label: "Enterprise" },
  { href: "/docs", label: "Docs" }
];

export const dashboardNav: NavItem[] = [
  { href: "/dashboard/overview", label: "Overview", allowedRoles: clientDashboardPermissions.overview },
  { href: "/dashboard/api-keys", label: "API Keys", allowedRoles: clientDashboardPermissions["api-keys"] },
  { href: "/dashboard/credits", label: "Credits", allowedRoles: clientDashboardPermissions.credits },
  { href: "/dashboard/billing", label: "Billing", allowedRoles: clientDashboardPermissions.billing },
  { href: "/dashboard/usage", label: "Usage", allowedRoles: clientDashboardPermissions.usage },
  { href: "/dashboard/activity", label: "Activity", allowedRoles: clientDashboardPermissions.activity },
  { href: "/dashboard/logs", label: "Logs", allowedRoles: clientDashboardPermissions.logs },
  { href: "/dashboard/presets", label: "Presets", allowedRoles: clientDashboardPermissions.presets },
  { href: "/dashboard/routing", label: "Routing", allowedRoles: clientDashboardPermissions.routing },
  { href: "/dashboard/playground", label: "Playground", allowedRoles: clientDashboardPermissions.playground },
  { href: "/dashboard/models", label: "Model Catalog", allowedRoles: clientDashboardPermissions.models },
  { href: "/dashboard/providers", label: "Providers", allowedRoles: clientDashboardPermissions.providers },
  { href: "/dashboard/team", label: "Team", allowedRoles: clientDashboardPermissions.team },
  { href: "/dashboard/settings", label: "Settings", allowedRoles: clientDashboardPermissions.settings },
  { href: "/dashboard/privacy", label: "Privacy", allowedRoles: clientDashboardPermissions.privacy },
  { href: "/dashboard/observability", label: "Observability", allowedRoles: clientDashboardPermissions.observability },
  { href: "/dashboard/webhooks", label: "Webhooks", allowedRoles: clientDashboardPermissions.webhooks },
  { href: "/dashboard/guardrails", label: "Guardrails", allowedRoles: clientDashboardPermissions.guardrails },
  { href: "/dashboard/management-keys", label: "Management Keys", allowedRoles: clientDashboardPermissions["management-keys"] }
];

export const adminNav: NavItem[] = [
  { href: "/admin/overview", label: "Overview", allowedRoles: adminConsolePermissions.overview },
  { href: "/admin/users", label: "Users", allowedRoles: adminConsolePermissions.users },
  { href: "/admin/organizations", label: "Organizations", allowedRoles: adminConsolePermissions.organizations },
  { href: "/admin/roles", label: "Roles", allowedRoles: adminConsolePermissions.roles },
  { href: "/admin/providers", label: "Providers", allowedRoles: adminConsolePermissions.providers },
  { href: "/admin/models", label: "Models", allowedRoles: adminConsolePermissions.models },
  { href: "/admin/model-mappings", label: "Mappings", allowedRoles: adminConsolePermissions["model-mappings"] },
  { href: "/admin/pricing", label: "Pricing", allowedRoles: adminConsolePermissions.pricing },
  { href: "/admin/credits", label: "Credits", allowedRoles: adminConsolePermissions.credits },
  { href: "/admin/payments", label: "Payments", allowedRoles: adminConsolePermissions.payments },
  { href: "/admin/usage", label: "Usage", allowedRoles: adminConsolePermissions.usage },
  { href: "/admin/requests", label: "Requests", allowedRoles: adminConsolePermissions.requests },
  { href: "/admin/incidents", label: "Incidents", allowedRoles: adminConsolePermissions.incidents },
  { href: "/admin/audit-logs", label: "Audit Logs", allowedRoles: adminConsolePermissions["audit-logs"] },
  { href: "/admin/content", label: "Content", allowedRoles: adminConsolePermissions.content },
  { href: "/admin/announcements", label: "Announcements", allowedRoles: adminConsolePermissions.announcements },
  { href: "/admin/feature-flags", label: "Feature Flags", allowedRoles: adminConsolePermissions["feature-flags"] },
  { href: "/admin/settings", label: "Settings", allowedRoles: adminConsolePermissions.settings }
];
