import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/admin-console/mocks/handlers";
import { resetAdminMockState } from "../../apps/admin-console/mocks/state";
import { adminService } from "../../apps/admin-console/services/admin";
import { featureFlagService } from "../../apps/admin-console/services/feature-flags";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetAdminMockState();
});
afterAll(() => server.close());

describe("admin feature flag mock API", () => {
  it("updates feature flags through dedicated endpoints and surfaces the change in the aggregate workspace", async () => {
    const featureFlag = await featureFlagService.updateFeatureFlag("flag_2", {
      state: "on",
      rollout: "100% internal orgs"
    });

    expect(featureFlag.state).toBe("on");
    expect(featureFlag.rollout).toBe("100% internal orgs");

    const workspace = await adminService.getWorkspace();
    expect(workspace.featureFlags.find((item) => item.id === "flag_2")?.state).toBe("on");
    expect(workspace.auditLogs[0]?.action).toBe("feature_flag.update");
  });
});
