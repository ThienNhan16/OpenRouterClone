"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Badge, Button, Card, CodeBlock, Select, Textarea } from "@openroute/ui";
import { formatCurrency } from "@openroute/utils";

import { trackAnalyticsEvent } from "@/lib/analytics";
import { workspaceService } from "@/services/workspace";

type PlaygroundConsoleProps = {
  modelOptions: string[];
  presetOptions: string[];
};

type PlaygroundStatus = "idle" | "running" | "streaming" | "success" | "error" | "cancelled";

type LastRequest = {
  model: string;
  preset: string;
  prompt: string;
};

function getErrorMessage(error: unknown) {
  if (error instanceof DOMException && error.name === "AbortError") {
    return "The playground request was cancelled before the response completed.";
  }

  if (typeof error === "object" && error && "message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "The playground request failed. Please retry when the service is healthy.";
}

export function PlaygroundConsole({ modelOptions, presetOptions }: PlaygroundConsoleProps) {
  const [model, setModel] = useState(modelOptions[0] ?? "aurora-prose-1");
  const [preset, setPreset] = useState(presetOptions[0] ?? "Incident triage");
  const [prompt, setPrompt] = useState("Summarize the failed release and propose a safer fallback route.");
  const [status, setStatus] = useState<PlaygroundStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [streamedContent, setStreamedContent] = useState("");
  const [response, setResponse] = useState<Awaited<ReturnType<typeof workspaceService.sendPlaygroundMessage>> | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const streamTimerRef = useRef<number | null>(null);
  const lastRequestRef = useRef<LastRequest | null>(null);

  const requestPreview = useMemo(
    () =>
      JSON.stringify(
        {
          model,
          preset,
          input: prompt,
          route: {
            preset,
            fallback: ["ember-lite-1"]
          }
        },
        null,
        2
      ),
    [model, preset, prompt]
  );

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) {
        window.clearInterval(streamTimerRef.current);
      }

      abortRef.current?.abort();
    };
  }, []);

  function startStreaming(nextResponse: NonNullable<typeof response>) {
    setResponse(nextResponse);
    setStreamedContent("");
    setStatus("streaming");

    let index = 0;
    streamTimerRef.current = window.setInterval(() => {
      if (index >= nextResponse.segments.length) {
        if (streamTimerRef.current) {
          window.clearInterval(streamTimerRef.current);
          streamTimerRef.current = null;
        }

        setStatus("success");
        return;
      }

      setStreamedContent((current) => current + nextResponse.segments[index]);
      index += 1;
    }, 260);
  }

  async function runPlaygroundRequest(nextRequest: LastRequest) {
    abortRef.current?.abort();
    if (streamTimerRef.current) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }

    const abortController = new AbortController();
    abortRef.current = abortController;
    lastRequestRef.current = nextRequest;
    trackAnalyticsEvent("playground_request_sent", {
      model: nextRequest.model,
      preset: nextRequest.preset
    });
    setStatus("running");
    setErrorMessage(null);
    setCopied(null);
    setStreamedContent("");
    setResponse(null);

    try {
      const nextResponse = await workspaceService.sendPlaygroundMessage({
        ...nextRequest,
        signal: abortController.signal
      });

      startStreaming(nextResponse);
    } catch (error) {
      if (abortController.signal.aborted) {
        setStatus("cancelled");
        setErrorMessage("The current playground run was cancelled.");
        return;
      }

      setStatus("error");
      setErrorMessage(getErrorMessage(error));
    }
  }

  function handleCancel() {
    abortRef.current?.abort();
    if (streamTimerRef.current) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }

    setStatus("cancelled");
    setErrorMessage("The current playground run was cancelled.");
    trackAnalyticsEvent("playground_request_cancelled", {
      model,
      preset
    });
  }

  async function copyText(value: string, label: string) {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    window.setTimeout(() => setCopied(null), 1800);
  }

  function downloadPreview() {
    const blob = new Blob([requestPreview], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "playground-request.json";
    link.click();
    URL.revokeObjectURL(link.href);
    trackAnalyticsEvent("playground_request_exported", {
      model,
      preset
    });
  }

  function downloadSnippet() {
    if (!response) {
      return;
    }

    const blob = new Blob([response.codeSnippet], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "playground-snippet.ts";
    link.click();
    URL.revokeObjectURL(link.href);
    trackAnalyticsEvent("playground_snippet_exported", {
      model: response.model,
      provider: response.provider
    });
  }

  const isBusy = status === "running" || status === "streaming";

  return (
    <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
      <Card title="Playground" description="Streaming, retry, cancel, and export are now part of the same reusable UI flow.">
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm">
            <span>Model</span>
            <Select onChange={(event) => setModel(event.target.value)} value={model}>
              {modelOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </label>
          <label className="grid gap-2 text-sm">
            <span>Preset</span>
            <Select onChange={(event) => setPreset(event.target.value)} value={preset}>
              {presetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </label>
          <label className="grid gap-2 text-sm">
            <span>Prompt</span>
            <Textarea onChange={(event) => setPrompt(event.target.value)} value={prompt} />
          </label>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() =>
                runPlaygroundRequest({
                  model,
                  preset,
                  prompt
                })
              }
            >
              {status === "running" ? "Requesting..." : status === "streaming" ? "Streaming..." : "Send request"}
            </Button>
            <Button disabled={!isBusy} onClick={handleCancel} variant="secondary">
              Cancel
            </Button>
            <Button
              disabled={!lastRequestRef.current || isBusy}
              onClick={() => {
                if (!lastRequestRef.current) {
                  return;
                }

                trackAnalyticsEvent("playground_request_retried", {
                  model: lastRequestRef.current.model,
                  preset: lastRequestRef.current.preset
                });
                void runPlaygroundRequest(lastRequestRef.current);
              }}
              variant="secondary"
            >
              Retry
            </Button>
            <Button onClick={downloadPreview} variant="secondary">
              Export JSON
            </Button>
          </div>
          <div className="flex flex-wrap gap-2" role="status">
            <Badge tone={status === "success" ? "success" : status === "error" ? "danger" : status === "cancelled" ? "warning" : "info"}>
              {status}
            </Badge>
            {copied ? <Badge tone="success">{copied} copied</Badge> : null}
            {errorMessage ? <Badge tone="danger">{errorMessage}</Badge> : null}
          </div>
        </div>
      </Card>

      <div className="grid gap-5">
        <Card title="Result" description="Latency, provider, cost, and stream state update as the response unfolds.">
          {response ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[20px] bg-[color:var(--panel-muted)] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">Provider</p>
                  <p className="mt-2 font-semibold">{response.provider}</p>
                </div>
                <div className="rounded-[20px] bg-[color:var(--panel-muted)] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">Latency</p>
                  <p className="mt-2 font-semibold">{response.latencyMs} ms</p>
                </div>
                <div className="rounded-[20px] bg-[color:var(--panel-muted)] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">Cost</p>
                  <p className="mt-2 font-semibold">{formatCurrency(response.costUsd)}</p>
                </div>
              </div>
              <div
                aria-live="polite"
                aria-busy={isBusy}
                className="min-h-[180px] rounded-[22px] bg-[color:var(--panel-muted)] p-5 text-sm leading-7 text-[color:var(--foreground)]"
              >
                {streamedContent || "Waiting for stream chunks..."}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => copyText(streamedContent || response.content, "Response")} variant="secondary">
                  Copy response
                </Button>
                <Button onClick={() => copyText(response.codeSnippet, "Snippet")} variant="secondary">
                  Copy snippet
                </Button>
                <Button onClick={downloadSnippet} variant="secondary">
                  Export snippet
                </Button>
              </div>
              <CodeBlock label="Export request" language="ts" value={response.codeSnippet} />
            </div>
          ) : (
            <div className="grid min-h-[280px] place-items-center rounded-[24px] border border-dashed border-[color:var(--border-strong)] bg-[color:var(--panel-muted)] px-6 text-center text-sm text-[color:var(--muted-foreground)]">
              Submit a playground request to preview model, provider, latency, and export code.
            </div>
          )}
        </Card>

        <CodeBlock label="Request preview" language="json" value={requestPreview} />
      </div>
    </div>
  );
}
