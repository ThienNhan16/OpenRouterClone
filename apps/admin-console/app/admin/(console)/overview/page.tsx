import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminOverviewPage() {
  assertAdminAccess("overview");
  return <AdminWorkspaceScreen page="overview" />;
}
