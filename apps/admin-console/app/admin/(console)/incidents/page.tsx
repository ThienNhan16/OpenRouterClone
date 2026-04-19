import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminIncidentsPage() {
  assertAdminAccess("incidents");
  return <AdminWorkspaceScreen page="incidents" />;
}
