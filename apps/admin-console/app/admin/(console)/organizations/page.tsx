import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminOrganizationsPage() {
  assertAdminAccess("organizations");
  return <AdminWorkspaceScreen page="organizations" />;
}
