"use server";

import { redirect } from "next/navigation";

import {
  createAdminSession,
  destroyAdminSession,
  verifyAdminCredentials,
} from "@/lib/auth";
import { hasDatabase } from "@/lib/db";
import { loginSchema } from "@/lib/validation";

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect("/admin/login?error=invalid");
  }

  if (!hasDatabase()) {
    redirect("/admin/login?error=database");
  }

  const session = await verifyAdminCredentials(
    parsed.data.email,
    parsed.data.password,
  );

  if (!session) {
    redirect("/admin/login?error=credentials");
  }

  await createAdminSession(session);
  redirect("/admin");
}

export async function logoutAction() {
  await destroyAdminSession();
  redirect("/admin/login?loggedout=1");
}
