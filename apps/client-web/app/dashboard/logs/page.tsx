import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardLogsPage() {
  assertClientAccess("logs");
  return <WorkspaceScreen page="logs" />;
}
