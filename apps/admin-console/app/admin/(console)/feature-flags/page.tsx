import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminFeatureFlagsPage() {
  assertAdminAccess("feature-flags");
  return <AdminWorkspaceScreen page="feature-flags" />;
}
