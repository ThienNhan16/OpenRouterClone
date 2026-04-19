"use server";

import { DEFAULT_CLIENT_ROLE, type ClientRole } from "@openroute/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "openroute-client-session";
const ROLE_COOKIE = "openroute-client-role";

export async function clientLoginAction() {
  cookies().set(SESSION_COOKIE, "demo-user", {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });
  cookies().set(ROLE_COOKIE, DEFAULT_CLIENT_ROLE, {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });

  redirect("/dashboard/overview");
}

export async function clientSignupAction() {
  cookies().set(SESSION_COOKIE, "demo-user", {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });
  cookies().set(ROLE_COOKIE, DEFAULT_CLIENT_ROLE, {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });

  redirect("/dashboard/overview");
}

export async function clientLogoutAction() {
  cookies().delete(SESSION_COOKIE);
  cookies().delete(ROLE_COOKIE);
  redirect("/");
}

export async function switchClientRoleAction(formData: FormData) {
  const role = formData.get("role");

  if (typeof role === "string") {
    cookies().set(ROLE_COOKIE, role as ClientRole, {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
  }

  redirect("/dashboard/overview");
}
