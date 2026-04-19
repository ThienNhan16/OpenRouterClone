import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/client-web/mocks/handlers";
import { resetClientMockState } from "../../apps/client-web/mocks/state";
import { privacyService } from "../../apps/client-web/services/privacy";
import { routingService } from "../../apps/client-web/services/routing";
import { workspaceService } from "../../apps/client-web/services/workspace";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetClientMockState();
});
afterAll(() => server.close());

describe("client routing policy mock API", () => {
  it("saves and applies routing policy while keeping workspace and privacy state in sync", async () => {
    const updated = await routingService.updateRoutingPolicy({
      name: "Privacy-first failover",
      primaryStrategy: "Health-aware with strict privacy lane",
      fallbackEnabled: true,
      privacyMode: false,
      zdrOnly: false,
      ordering: ["Aurora Prose 1 via Nimbus", "Ember Lite 1 via Tidal"],
      notes: "Allow mixed providers during lower-risk requests while still keeping failover enabled."
    });

    expect(updated.name).toBe("Privacy-first failover");
    expect(updated.ordering).toHaveLength(2);

    const applied = await routingService.applyRoutingPolicy();
    expect(applied.appliedAt).not.toBeNull();

    const workspace = await workspaceService.getWorkspace();
    expect(workspace.routingPolicy.name).toBe("Privacy-first failover");
    expect(workspace.routingPolicy.appliedAt).toBe(applied.appliedAt);

    const privacy = await privacyService.getPrivacySettings();
    expect(privacy.privacyMode).toBe(false);
  });
});
