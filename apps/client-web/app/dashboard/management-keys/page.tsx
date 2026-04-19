import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardManagementKeysPage() {
  assertClientAccess("management-keys");
  return <WorkspaceScreen page="management-keys" />;
}
