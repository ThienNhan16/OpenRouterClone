import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardRoutingPage() {
  assertClientAccess("routing");
  return <WorkspaceScreen page="routing" />;
}
