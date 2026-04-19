import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardGuardrailsPage() {
  assertClientAccess("guardrails");
  return <WorkspaceScreen page="guardrails" />;
}
