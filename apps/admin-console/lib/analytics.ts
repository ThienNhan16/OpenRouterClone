"use client";

type AnalyticsValue = string | number | boolean | null | undefined;
type AnalyticsProperties = Record<string, AnalyticsValue>;

type AnalyticsPayload = {
  name: string;
  path: string;
  properties: AnalyticsProperties;
  timestamp: string;
};

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, parameters?: AnalyticsProperties) => void;
    plausible?: (eventName: string, options?: { props?: AnalyticsProperties }) => void;
    umami?: {
      track: (eventName: string, properties?: AnalyticsProperties) => void;
    };
  }
}

function getProvider() {
  return process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER?.trim().toLowerCase() ?? "";
}

function shouldLogLocally() {
  return process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true" || getProvider() === "console";
}

export function trackAnalyticsEvent(name: string, properties: AnalyticsProperties = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const payload: AnalyticsPayload = {
    name,
    path: window.location.pathname,
    properties,
    timestamp: new Date().toISOString()
  };

  window.dispatchEvent(new CustomEvent("openroute:analytics", { detail: payload }));

  const provider = getProvider();
  if (provider === "gtag" && typeof window.gtag === "function") {
    window.gtag("event", name, properties);
  }

  if (provider === "plausible" && typeof window.plausible === "function") {
    window.plausible(name, { props: properties });
  }

  if (provider === "umami" && typeof window.umami?.track === "function") {
    window.umami.track(name, properties);
  }

  if (shouldLogLocally()) {
    console.info("[openroute-analytics]", payload);
  }
}

export function trackPageView(path: string) {
  trackAnalyticsEvent("page_view", { path });
}
