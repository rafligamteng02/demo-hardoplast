"use server";

import { InquiryStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { updateInquiryStatus } from "@/lib/data/admin";

export async function updateInquiryStatusAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as InquiryStatus;

  if (!id || !Object.values(InquiryStatus).includes(status)) {
    redirect("/admin/inquiries?error=Status inquiry tidak valid.");
  }

  try {
    await updateInquiryStatus(id, status);
  } catch (error) {
    console.error("Failed to update inquiry", error);
    redirect("/admin/inquiries?error=Inquiry gagal diperbarui.");
  }

  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");
  redirect("/admin/inquiries?saved=1");
}
