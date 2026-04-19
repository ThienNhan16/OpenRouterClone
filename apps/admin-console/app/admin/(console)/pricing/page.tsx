import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminPricingPage() {
  assertAdminAccess("pricing");
  return <AdminWorkspaceScreen page="pricing" />;
}
