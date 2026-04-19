import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardApiKeysPage() {
  assertClientAccess("api-keys");
  return <WorkspaceScreen page="api-keys" />;
}
