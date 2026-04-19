import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminUsagePage() {
  assertAdminAccess("usage");
  return <AdminWorkspaceScreen page="usage" />;
}
