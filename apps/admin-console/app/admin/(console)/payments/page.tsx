import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminPaymentsPage() {
  assertAdminAccess("payments");
  return <AdminWorkspaceScreen page="payments" />;
}
