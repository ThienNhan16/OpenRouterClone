import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminAuditLogsPage() {
  assertAdminAccess("audit-logs");
  return <AdminWorkspaceScreen page="audit-logs" />;
}
