import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminModelMappingsPage() {
  assertAdminAccess("model-mappings");
  return <AdminWorkspaceScreen page="model-mappings" />;
}
