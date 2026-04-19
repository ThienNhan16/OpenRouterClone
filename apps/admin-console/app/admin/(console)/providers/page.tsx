import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminProvidersPage() {
  assertAdminAccess("providers");
  return <AdminWorkspaceScreen page="providers" />;
}
