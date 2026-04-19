import {
  hasAdminConsoleAccess,
  hasClientDashboardAccess
} from "@openroute/types";

describe("RBAC permissions", () => {
  it("allows org admins to access sensitive client settings", () => {
    expect(hasClientDashboardAccess("org_admin", "privacy")).toBe(true);
    expect(hasClientDashboardAccess("org_admin", "webhooks")).toBe(true);
  });

  it("blocks regular users from billing-only client surfaces", () => {
    expect(hasClientDashboardAccess("user", "billing")).toBe(false);
    expect(hasClientDashboardAccess("user", "privacy")).toBe(false);
  });

  it("keeps admin console write surfaces behind the correct roles", () => {
    expect(hasAdminConsoleAccess("ops_admin", "providers")).toBe(true);
    expect(hasAdminConsoleAccess("support_admin", "providers")).toBe(false);
    expect(hasAdminConsoleAccess("super_admin", "settings")).toBe(true);
    expect(hasAdminConsoleAccess("finance_admin", "settings")).toBe(false);
  });
});
