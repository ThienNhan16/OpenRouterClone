import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminRolesPage() {
  assertAdminAccess("roles");
  return <AdminWorkspaceScreen page="roles" />;
}
