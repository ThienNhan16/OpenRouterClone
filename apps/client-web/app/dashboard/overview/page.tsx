import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardOverviewPage() {
  assertClientAccess("overview");
  return <WorkspaceScreen page="overview" />;
}
