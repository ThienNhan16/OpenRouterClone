import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminModelsPage() {
  assertAdminAccess("models");
  return <AdminWorkspaceScreen page="models" />;
}
