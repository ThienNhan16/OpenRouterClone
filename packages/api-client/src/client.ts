import type { AppError } from "@openroute/types";

import { API_BASE_URL } from "./config";

type RequestOptions = {
  params?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  headers?: HeadersInit;
  signal?: AbortSignal;
};

function buildRequestUrl(path: string, params?: RequestOptions["params"]) {
  const url = API_BASE_URL ? new URL(path, API_BASE_URL) : new URL(path, "http://mock.local");

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return API_BASE_URL ? url.toString() : `${url.pathname}${url.search}`;
}

async function request<T>(path: string, init: RequestInit = {}, options?: RequestOptions): Promise<T> {
  const requestUrl = buildRequestUrl(path, options?.params);

  const response = await fetch(requestUrl, {
    ...init,
    signal: options?.signal,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    },
    body: options?.body ? JSON.stringify(options.body) : init.body
  });

  if (!response.ok) {
    let details: unknown = undefined;

    try {
      details = await response.json();
    } catch {
      details = await response.text();
    }

    const error: AppError = {
      code: `http_${response.status}`,
      message: response.statusText || "Request failed",
      details
    };

    throw error;
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  get<T>(path: string, options?: RequestOptions) {
    return request<T>(path, { method: "GET" }, options);
  },
  post<T>(path: string, body?: unknown, options?: RequestOptions) {
    return request<T>(path, { method: "POST" }, { ...options, body });
  },
  patch<T>(path: string, body?: unknown, options?: RequestOptions) {
    return request<T>(path, { method: "PATCH" }, { ...options, body });
  },
  delete<T>(path: string, options?: RequestOptions) {
    return request<T>(path, { method: "DELETE" }, options);
  }
};
