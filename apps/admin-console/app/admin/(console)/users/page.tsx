import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminUsersPage() {
  assertAdminAccess("users");
  return <AdminWorkspaceScreen page="users" />;
}
