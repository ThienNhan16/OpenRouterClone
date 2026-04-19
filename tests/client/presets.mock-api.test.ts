import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/client-web/mocks/handlers";
import { resetClientMockState } from "../../apps/client-web/mocks/state";
import { presetService } from "../../apps/client-web/services/presets";
import { workspaceService } from "../../apps/client-web/services/workspace";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetClientMockState();
});
afterAll(() => server.close());

describe("client presets mock API", () => {
  it("creates, updates, and deletes presets through dedicated endpoints", async () => {
    const initialPresets = await presetService.listPresets();
    expect(initialPresets).toHaveLength(2);

    const created = await presetService.createPreset({
      name: "Daily exec brief",
      visibility: "org",
      summary: "Summarize the day with leadership-ready bullets.",
      tags: ["leadership", "brief"],
      instructions: "Summarize the operational day in five bullets, then add one risk and one recommendation.",
      defaultModel: "aurora-prose-1",
      routeHint: "reasoning-safe"
    });

    expect(created.version).toBe(1);

    const updated = await presetService.updatePreset(created.id, {
      name: "Daily exec brief",
      visibility: "org",
      summary: "Summarize the day with leadership-ready bullets and top risks.",
      tags: ["leadership", "brief", "risk"],
      instructions: "Summarize the day in five bullets, then call out risk level and the safest next action.",
      defaultModel: "atlas-code-2",
      routeHint: "ops-escalation"
    });

    expect(updated.version).toBe(2);
    expect(updated.defaultModel).toBe("atlas-code-2");

    const workspaceAfterUpdate = await workspaceService.getWorkspace();
    expect(workspaceAfterUpdate.presets.find((item) => item.id === created.id)?.routeHint).toBe("ops-escalation");

    const deleted = await presetService.deletePreset(created.id);
    expect(deleted.ok).toBe(true);

    const workspaceAfterDelete = await workspaceService.getWorkspace();
    expect(workspaceAfterDelete.presets.find((item) => item.id === created.id)).toBeUndefined();
  });
});
