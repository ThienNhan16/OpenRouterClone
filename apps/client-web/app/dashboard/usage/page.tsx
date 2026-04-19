import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardUsagePage() {
  assertClientAccess("usage");
  return <WorkspaceScreen page="usage" />;
}
