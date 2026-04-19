import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminCreditsPage() {
  assertAdminAccess("credits");
  return <AdminWorkspaceScreen page="credits" />;
}
