"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import type { PrivacySettingsDto } from "@openroute/types";
import { Badge, Button, Card, Input } from "@openroute/ui";

import { useCreateApiKeyMutation } from "@/hooks/use-api-key-queries";
import { useUpdatePrivacySettingsMutation } from "@/hooks/use-privacy-queries";
import { trackAnalyticsEvent } from "@/lib/analytics";

const apiKeySchema = z.object({
  label: z.string().min(2, "A label helps identify the key."),
  monthlyLimit: z.coerce.number().min(50, "Use a sensible minimum budget."),
  rpmLimit: z.coerce.number().min(10, "RPM limit should be at least 10.")
});

type ApiKeyValues = z.infer<typeof apiKeySchema>;

function getMutationMessage(error: unknown) {
  if (typeof error === "object" && error && "message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "The request could not be completed. Please try again.";
}

export function CreateApiKeyCard() {
  const createMutation = useCreateApiKeyMutation();
  const [lastCreatedLabel, setLastCreatedLabel] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ApiKeyValues>({
    resolver: zodResolver(apiKeySchema),
    defaultValues: {
      label: "",
      monthlyLimit: 500,
      rpmLimit: 60
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    const apiKey = await createMutation.mutateAsync(values);
    trackAnalyticsEvent("api_key_created", {
      key_id: apiKey.id,
      label: apiKey.label
    });
    setLastCreatedLabel(apiKey.label);
    reset();
  });

  return (
    <Card title="Create API key" description="This card now uses the dedicated mock API contract behind MSW.">
      <form className="grid gap-4" onSubmit={onSubmit}>
        <label className="grid gap-2 text-sm">
          <span>Label</span>
          <Input {...register("label")} placeholder="Production Worker" />
          {errors.label ? <span className="text-xs text-[color:var(--danger-500)]">{errors.label.message}</span> : null}
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Monthly limit</span>
            <Input {...register("monthlyLimit")} type="number" />
            {errors.monthlyLimit ? (
              <span className="text-xs text-[color:var(--danger-500)]">{errors.monthlyLimit.message}</span>
            ) : null}
          </label>
          <label className="grid gap-2 text-sm">
            <span>RPM limit</span>
            <Input {...register("rpmLimit")} type="number" />
            {errors.rpmLimit ? <span className="text-xs text-[color:var(--danger-500)]">{errors.rpmLimit.message}</span> : null}
          </label>
        </div>
        <Button disabled={createMutation.isPending} type="submit">
          {createMutation.isPending ? "Creating..." : "Generate key"}
        </Button>
        {lastCreatedLabel ? <Badge tone="success">Created &quot;{lastCreatedLabel}&quot; through `POST /api/api-keys`.</Badge> : null}
        {createMutation.isError ? <Badge tone="danger">{getMutationMessage(createMutation.error)}</Badge> : null}
      </form>
    </Card>
  );
}

const privacySchema = z.object({
  retentionWindow: z.string().min(4, "Retention summary is required."),
  privacyMode: z.boolean(),
  promptLogging: z.boolean()
});

type PrivacyValues = z.infer<typeof privacySchema>;

type PrivacySettingsCardProps = {
  privacy: PrivacySettingsDto;
};

export function PrivacySettingsCard({ privacy }: PrivacySettingsCardProps) {
  const updateMutation = useUpdatePrivacySettingsMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitSuccessful }
  } = useForm<PrivacyValues>({
    resolver: zodResolver(privacySchema),
    defaultValues: {
      retentionWindow: privacy.retentionWindow,
      privacyMode: privacy.privacyMode,
      promptLogging: privacy.promptLogging
    }
  });

  useEffect(() => {
    reset({
      retentionWindow: privacy.retentionWindow,
      privacyMode: privacy.privacyMode,
      promptLogging: privacy.promptLogging
    });
  }, [privacy, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const nextSettings = await updateMutation.mutateAsync(values);
    trackAnalyticsEvent("privacy_settings_saved", {
      privacy_mode: nextSettings.privacyMode,
      prompt_logging: nextSettings.promptLogging
    });
  });

  return (
    <Card title="Privacy controls" description="Prompt logging, retention, and privacy mode now use a dedicated settings endpoint.">
      <form className="grid gap-4" onSubmit={onSubmit}>
        <label className="grid gap-2 text-sm">
          <span>Retention window</span>
          <Input {...register("retentionWindow")} />
        </label>
        <label className="flex items-center gap-3 rounded-[20px] bg-[color:var(--panel-muted)] px-4 py-3 text-sm">
          <input {...register("privacyMode")} type="checkbox" />
          Enable privacy mode
        </label>
        <label className="flex items-center gap-3 rounded-[20px] bg-[color:var(--panel-muted)] px-4 py-3 text-sm">
          <input {...register("promptLogging")} type="checkbox" />
          Allow prompt logging
        </label>
        <Button disabled={updateMutation.isPending} type="submit">
          {updateMutation.isPending ? "Saving..." : "Save controls"}
        </Button>
        {isSubmitSuccessful && updateMutation.isSuccess ? (
          <Badge tone="success">Saved through `PATCH /api/settings/privacy`.</Badge>
        ) : null}
        {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
      </form>
    </Card>
  );
}
