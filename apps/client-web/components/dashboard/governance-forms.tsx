"use client";

import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import type { PresetDto, RoutingPolicyDto } from "@openroute/types";
import { Badge, Button, Card, ConfirmDialog, EmptyState, Input, Select, Textarea } from "@openroute/ui";
import { formatDateTime } from "@openroute/utils";

import {
  useCreatePresetMutation,
  useDeletePresetMutation,
  useUpdatePresetMutation
} from "@/hooks/use-preset-queries";
import {
  useApplyRoutingPolicyMutation,
  useUpdateRoutingPolicyMutation
} from "@/hooks/use-routing-queries";
import { trackAnalyticsEvent } from "@/lib/analytics";

const presetSchema = z.object({
  name: z.string().min(2, "Preset name should be at least 2 characters."),
  visibility: z.enum(["personal", "org"]),
  summary: z.string().min(8, "Add a short summary so teammates understand the intent."),
  tags: z.string().min(2, "Use at least one tag."),
  instructions: z.string().min(20, "Preset instructions should be more explicit."),
  defaultModel: z.string().min(2, "Choose a default model."),
  routeHint: z.string().min(2, "Add a route hint for operators.")
});

const routingPolicySchema = z.object({
  name: z.string().min(2, "Route name is required."),
  primaryStrategy: z.string().min(4, "Describe the primary routing strategy."),
  fallbackEnabled: z.boolean(),
  privacyMode: z.boolean(),
  zdrOnly: z.boolean(),
  ordering: z.string().min(6, "Add at least one routing lane."),
  notes: z.string().min(12, "Capture the operational note for this policy.")
});

type PresetValues = z.infer<typeof presetSchema>;
type RoutingPolicyValues = z.infer<typeof routingPolicySchema>;

function getMutationMessage(error: unknown) {
  if (typeof error === "object" && error && "message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "The request could not be completed. Please retry when the service is healthy.";
}

function toPresetValues(preset: PresetDto): PresetValues {
  return {
    name: preset.name,
    visibility: preset.visibility,
    summary: preset.summary,
    tags: preset.tags.join(", "),
    instructions: preset.instructions,
    defaultModel: preset.defaultModel,
    routeHint: preset.routeHint
  };
}

function parsePresetValues(values: PresetValues) {
  return {
    ...values,
    tags: values.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
  };
}

export function PresetManager({ presets }: { presets: PresetDto[] }) {
  const createMutation = useCreatePresetMutation();
  const updateMutation = useUpdatePresetMutation();
  const deleteMutation = useDeletePresetMutation();
  const [lastCreatedName, setLastCreatedName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<PresetValues>({
    resolver: zodResolver(presetSchema),
    defaultValues: {
      name: "",
      visibility: "personal",
      summary: "",
      tags: "ops",
      instructions: "",
      defaultModel: "aurora-prose-1",
      routeHint: "reasoning-safe"
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    const preset = await createMutation.mutateAsync(parsePresetValues(values));
    trackAnalyticsEvent("preset_created", {
      preset_id: preset.id,
      visibility: preset.visibility
    });
    setLastCreatedName(preset.name);
    reset({
      name: "",
      visibility: "personal",
      summary: "",
      tags: "ops",
      instructions: "",
      defaultModel: "aurora-prose-1",
      routeHint: "reasoning-safe"
    });
  });

  return (
    <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
      <Card title="Create preset" description="Preset CRUD now goes through dedicated endpoints and shared query keys.">
        <form className="grid gap-4" onSubmit={onSubmit}>
          <label className="grid gap-2 text-sm">
            <span>Name</span>
            <Input {...register("name")} placeholder="Executive escalation summary" />
            {errors.name ? <span className="text-xs text-[color:var(--danger-500)]">{errors.name.message}</span> : null}
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span>Visibility</span>
              <Select {...register("visibility")}>
                <option value="personal">Personal</option>
                <option value="org">Org</option>
              </Select>
            </label>
            <label className="grid gap-2 text-sm">
              <span>Default model</span>
              <Input {...register("defaultModel")} placeholder="aurora-prose-1" />
            </label>
          </div>
          <label className="grid gap-2 text-sm">
            <span>Summary</span>
            <Input {...register("summary")} placeholder="Short high-signal summary for teammates" />
            {errors.summary ? <span className="text-xs text-[color:var(--danger-500)]">{errors.summary.message}</span> : null}
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span>Tags</span>
              <Input {...register("tags")} placeholder="ops, incident, summary" />
            </label>
            <label className="grid gap-2 text-sm">
              <span>Route hint</span>
              <Input {...register("routeHint")} placeholder="reasoning-safe" />
            </label>
          </div>
          <label className="grid gap-2 text-sm">
            <span>Instructions</span>
            <Textarea {...register("instructions")} placeholder="Describe the expected output format, tone, and risk posture." />
            {errors.instructions ? (
              <span className="text-xs text-[color:var(--danger-500)]">{errors.instructions.message}</span>
            ) : null}
          </label>
          <Button disabled={createMutation.isPending} type="submit">
            {createMutation.isPending ? "Creating..." : "Create preset"}
          </Button>
          {lastCreatedName ? <Badge tone="success">Created &quot;{lastCreatedName}&quot; through `POST /api/presets`.</Badge> : null}
          {createMutation.isError ? <Badge tone="danger">{getMutationMessage(createMutation.error)}</Badge> : null}
        </form>
      </Card>

      <div className="grid gap-4">
        {presets.length ? (
          presets.map((preset) => (
            <EditablePresetCard
              deleteMutation={deleteMutation}
              key={preset.id}
              preset={preset}
              updateMutation={updateMutation}
            />
          ))
        ) : (
          <Card title="No presets yet">
            <EmptyState
              description="Create the first reusable preset so routing and playground teams can standardize prompts."
              title="No preset found"
            />
          </Card>
        )}
      </div>
    </div>
  );
}

function EditablePresetCard({
  preset,
  updateMutation,
  deleteMutation
}: {
  preset: PresetDto;
  updateMutation: ReturnType<typeof useUpdatePresetMutation>;
  deleteMutation: ReturnType<typeof useDeletePresetMutation>;
}) {
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<PresetValues>({
    resolver: zodResolver(presetSchema),
    defaultValues: toPresetValues(preset)
  });

  useEffect(() => {
    reset(toPresetValues(preset));
  }, [preset, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const updatedPreset = await updateMutation.mutateAsync({
      id: preset.id,
      input: parsePresetValues(values)
    });
    trackAnalyticsEvent("preset_updated", {
      preset_id: updatedPreset.id,
      visibility: updatedPreset.visibility,
      version: updatedPreset.version
    });
    setLastSavedId(preset.id);
  });

  return (
    <Card title={preset.name} description={`v${preset.version} • ${preset.visibility}`}>
      <form className="grid gap-4" onSubmit={onSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Name</span>
            <Input {...register("name")} />
            {errors.name ? <span className="text-xs text-[color:var(--danger-500)]">{errors.name.message}</span> : null}
          </label>
          <label className="grid gap-2 text-sm">
            <span>Visibility</span>
            <Select {...register("visibility")}>
              <option value="personal">Personal</option>
              <option value="org">Org</option>
            </Select>
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          <span>Summary</span>
          <Input {...register("summary")} />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Default model</span>
            <Input {...register("defaultModel")} />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Route hint</span>
            <Input {...register("routeHint")} />
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          <span>Tags</span>
          <Input {...register("tags")} />
        </label>
        <label className="grid gap-2 text-sm">
          <span>Instructions</span>
          <Textarea {...register("instructions")} />
        </label>
        <div className="flex flex-wrap gap-3">
          <Button disabled={updateMutation.isPending} type="submit">
            {updateMutation.isPending && updateMutation.variables?.id === preset.id ? "Saving..." : "Save preset"}
          </Button>
          <Button
            disabled={deleteMutation.isPending}
            onClick={() => setDeleteDialogOpen(true)}
            type="button"
            variant="danger"
          >
            {deleteMutation.isPending && deleteMutation.variables === preset.id ? "Deleting..." : "Delete"}
          </Button>
        </div>
        {lastSavedId === preset.id && updateMutation.isSuccess ? (
          <Badge tone="success">Saved through `PATCH /api/presets/:id`.</Badge>
        ) : null}
        {deleteMutation.isSuccess && deleteMutation.variables === preset.id ? (
          <Badge tone="warning">Deleted through `DELETE /api/presets/:id`.</Badge>
        ) : null}
        {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
        {deleteMutation.isError ? <Badge tone="danger">{getMutationMessage(deleteMutation.error)}</Badge> : null}
      </form>
      <ConfirmDialog
        cancelLabel="Keep preset"
        confirmLabel="Delete preset"
        description="Deleting a preset removes it from the shared prompt catalog and can break saved playground habits for teammates."
        isPending={deleteMutation.isPending && deleteMutation.variables === preset.id}
        onCancel={() => setDeleteDialogOpen(false)}
        onConfirm={async () => {
          const deletedPreset = await deleteMutation.mutateAsync(preset.id);
          trackAnalyticsEvent("preset_deleted", {
            preset_id: deletedPreset.id
          });
          setDeleteDialogOpen(false);
        }}
        open={deleteDialogOpen}
        title={`Delete "${preset.name}"?`}
      >
        <p className="text-[color:var(--muted-foreground)]">
          This action maps to <code>DELETE /api/presets/:id</code> and should stay guarded once the real backend arrives.
        </p>
      </ConfirmDialog>
    </Card>
  );
}

export function RoutingPolicyEditor({ routingPolicy }: { routingPolicy: RoutingPolicyDto }) {
  const updateMutation = useUpdateRoutingPolicyMutation();
  const applyMutation = useApplyRoutingPolicyMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<RoutingPolicyValues>({
    resolver: zodResolver(routingPolicySchema),
    defaultValues: {
      name: routingPolicy.name,
      primaryStrategy: routingPolicy.primaryStrategy,
      fallbackEnabled: routingPolicy.fallbackEnabled,
      privacyMode: routingPolicy.privacyMode,
      zdrOnly: routingPolicy.zdrOnly,
      ordering: routingPolicy.ordering.join("\n"),
      notes: routingPolicy.notes
    }
  });

  useEffect(() => {
    reset({
      name: routingPolicy.name,
      primaryStrategy: routingPolicy.primaryStrategy,
      fallbackEnabled: routingPolicy.fallbackEnabled,
      privacyMode: routingPolicy.privacyMode,
      zdrOnly: routingPolicy.zdrOnly,
      ordering: routingPolicy.ordering.join("\n"),
      notes: routingPolicy.notes
    });
  }, [routingPolicy, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const updatedPolicy = await updateMutation.mutateAsync({
      name: values.name,
      primaryStrategy: values.primaryStrategy,
      fallbackEnabled: values.fallbackEnabled,
      privacyMode: values.privacyMode,
      zdrOnly: values.zdrOnly,
      ordering: values.ordering.split("\n").map((item) => item.trim()).filter(Boolean),
      notes: values.notes
    });
    trackAnalyticsEvent("routing_policy_saved", {
      policy_id: updatedPolicy.id,
      fallback_enabled: updatedPolicy.fallbackEnabled,
      privacy_mode: updatedPolicy.privacyMode
    });
  });

  return (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <Card title="Edit routing policy" description="Save updates separately from the explicit apply step.">
        <form className="grid gap-4" onSubmit={onSubmit}>
          <label className="grid gap-2 text-sm">
            <span>Name</span>
            <Input {...register("name")} />
            {errors.name ? <span className="text-xs text-[color:var(--danger-500)]">{errors.name.message}</span> : null}
          </label>
          <label className="grid gap-2 text-sm">
            <span>Primary strategy</span>
            <Input {...register("primaryStrategy")} />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Lane ordering</span>
            <Textarea
              {...register("ordering")}
              placeholder={"Aurora Prose 1 via Nimbus\nAtlas Code 2 via Orbit\nEmber Lite 1 via Tidal"}
            />
            {errors.ordering ? <span className="text-xs text-[color:var(--danger-500)]">{errors.ordering.message}</span> : null}
          </label>
          <label className="grid gap-2 text-sm">
            <span>Operational notes</span>
            <Textarea {...register("notes")} />
          </label>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="flex items-center gap-3 rounded-[20px] bg-[color:var(--panel-muted)] px-4 py-3 text-sm">
              <input {...register("fallbackEnabled")} type="checkbox" />
              Fallback enabled
            </label>
            <label className="flex items-center gap-3 rounded-[20px] bg-[color:var(--panel-muted)] px-4 py-3 text-sm">
              <input {...register("privacyMode")} type="checkbox" />
              Privacy mode
            </label>
            <label className="flex items-center gap-3 rounded-[20px] bg-[color:var(--panel-muted)] px-4 py-3 text-sm">
              <input {...register("zdrOnly")} type="checkbox" />
              ZDR only
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button disabled={updateMutation.isPending} type="submit">
              {updateMutation.isPending ? "Saving..." : "Save draft"}
            </Button>
            <Button
              disabled={applyMutation.isPending}
              onClick={async () => {
                const appliedPolicy = await applyMutation.mutateAsync();
                trackAnalyticsEvent("routing_policy_applied", {
                  policy_id: appliedPolicy.id,
                  applied_at: appliedPolicy.appliedAt ?? "unknown"
                });
              }}
              type="button"
              variant="secondary"
            >
              {applyMutation.isPending ? "Applying..." : "Apply policy"}
            </Button>
          </div>
          {updateMutation.isSuccess ? <Badge tone="success">Saved through `PATCH /api/settings/routing-policy`.</Badge> : null}
          {applyMutation.isSuccess ? <Badge tone="success">Applied through `POST /api/settings/routing-policy/apply`.</Badge> : null}
          {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
          {applyMutation.isError ? <Badge tone="danger">{getMutationMessage(applyMutation.error)}</Badge> : null}
        </form>
      </Card>

      <Card title={routingPolicy.name} description="Current rollout status">
        <div className="grid gap-4 text-sm">
          <div className="flex flex-wrap gap-2">
            <Badge tone="info">{routingPolicy.primaryStrategy}</Badge>
            <Badge tone={routingPolicy.fallbackEnabled ? "success" : "warning"}>
              {routingPolicy.fallbackEnabled ? "Fallback enabled" : "Fallback disabled"}
            </Badge>
            <Badge tone={routingPolicy.privacyMode ? "success" : "neutral"}>
              {routingPolicy.privacyMode ? "Privacy mode on" : "Privacy mode off"}
            </Badge>
            <Badge tone={routingPolicy.zdrOnly ? "success" : "neutral"}>
              {routingPolicy.zdrOnly ? "ZDR only" : "Mixed providers"}
            </Badge>
          </div>
          <div className="grid gap-3">
            {routingPolicy.ordering.map((step, index) => (
              <div className="rounded-[22px] bg-[color:var(--panel-muted)] p-4" key={step}>
                Lane {index + 1}: {step}
              </div>
            ))}
          </div>
          <div className="rounded-[22px] bg-[color:var(--panel-muted)] p-4 leading-7 text-[color:var(--muted-foreground)]">
            {routingPolicy.notes}
          </div>
          <div className="grid gap-2 text-[color:var(--muted-foreground)]">
            <p>Updated: {formatDateTime(routingPolicy.updatedAt)}</p>
            <p>Last applied: {routingPolicy.appliedAt ? formatDateTime(routingPolicy.appliedAt) : "Not applied yet"}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
