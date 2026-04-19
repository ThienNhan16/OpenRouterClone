import type { ClientWorkspaceDto, PlaygroundResponseDto } from "@openroute/types";

export interface WorkspaceService {
  getWorkspace(): Promise<ClientWorkspaceDto>;
  sendPlaygroundMessage(input: {
    model: string;
    prompt: string;
    preset?: string;
    signal?: AbortSignal;
  }): Promise<PlaygroundResponseDto>;
}

export function normalizeWorkspacePayload(payload: ClientWorkspaceDto) {
  return payload;
}

export function normalizePlaygroundPayload(payload: PlaygroundResponseDto) {
  return payload;
}
