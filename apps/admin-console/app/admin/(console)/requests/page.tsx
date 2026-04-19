import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminRequestsPage() {
  assertAdminAccess("requests");
  return <AdminWorkspaceScreen page="requests" />;
}
