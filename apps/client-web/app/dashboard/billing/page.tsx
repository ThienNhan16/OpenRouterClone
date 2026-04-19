import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardBillingPage() {
  assertClientAccess("billing");
  return <WorkspaceScreen page="billing" />;
}
