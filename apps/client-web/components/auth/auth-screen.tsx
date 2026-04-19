"use client";

import type { FormHTMLAttributes } from "react";

import Link from "next/link";

import { Badge, Button, Card, Input } from "@openroute/ui";

import { trackAnalyticsEvent } from "@/lib/analytics";

type AuthScreenProps = {
  mode: "login" | "signup";
  action: FormHTMLAttributes<HTMLFormElement>["action"];
};

export function AuthScreen({ mode, action }: AuthScreenProps) {
  const isSignup = mode === "signup";

  return (
    <main className="page-shell grid min-h-[calc(100vh-120px)] items-center gap-6 py-10 lg:grid-cols-[1.05fr_0.95fr]" id="main-content">
      <div className="hero-grid rounded-[36px] border border-[color:var(--border-soft)] px-8 py-10 lg:px-12 lg:py-14">
        <Badge tone="info">Mock authentication</Badge>
        <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-tight md:text-5xl">
          {isSignup ? "Create a workspace that routes AI with intent." : "Step back into your routing command center."}
        </h1>
        <p className="mt-4 max-w-xl text-sm text-[color:var(--muted-foreground)] md:text-base">
          {isSignup
            ? "This demo form creates a mock session cookie and lands you in the dashboard, where every page is already wired to service abstractions."
            : "Sign in to review usage, tune fallback policies, inspect logs, and manage scoped API access."}
        </p>
      </div>

      <div className="mx-auto w-full max-w-md">
        <Card title={isSignup ? "Create workspace" : "Welcome back"} description="Auth is scaffolded with a cookie-backed mock session for protected routes.">
          <form
            action={action}
            className="grid gap-4"
            onSubmitCapture={() =>
              trackAnalyticsEvent(isSignup ? "signup_submitted" : "login_submitted", {
                surface: "auth_screen"
              })
            }
          >
            {isSignup ? (
              <label className="grid gap-2 text-sm">
                <span>Workspace name</span>
                <Input name="workspace" placeholder="Northbank Labs" required />
              </label>
            ) : null}
            <label className="grid gap-2 text-sm">
              <span>Email</span>
              <Input name="email" type="email" placeholder="you@company.com" required />
            </label>
            <label className="grid gap-2 text-sm">
              <span>Password</span>
              <Input name="password" type="password" placeholder="••••••••" required />
            </label>
            <Button className="w-full" type="submit">
              {isSignup ? "Create workspace" : "Log in"}
            </Button>
          </form>

          <p className="mt-4 text-sm text-[color:var(--muted-foreground)]">
            {isSignup ? "Already have access?" : "Need a workspace?"}{" "}
            <Link className="font-semibold text-[color:var(--accent-700)]" href={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Log in" : "Sign up"}
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}
