"use server";

import { DEFAULT_ADMIN_ROLE, type AdminRole } from "@openroute/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "openroute-admin-session";
const ROLE_COOKIE = "openroute-admin-role";

export async function adminLoginAction() {
  cookies().set(SESSION_COOKIE, "ops-admin", {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });
  cookies().set(ROLE_COOKIE, DEFAULT_ADMIN_ROLE, {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });

  redirect("/admin/overview");
}

export async function adminLogoutAction() {
  cookies().delete(SESSION_COOKIE);
  cookies().delete(ROLE_COOKIE);
  redirect("/admin/login");
}

export async function switchAdminRoleAction(formData: FormData) {
  const role = formData.get("role");

  if (typeof role === "string") {
    cookies().set(ROLE_COOKIE, role as AdminRole, {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
  }

  redirect("/admin/overview");
}
