"use server";

import { Locale } from "@prisma/client";

import { getPrisma, hasDatabase } from "@/lib/db";
import { inquirySchema } from "@/lib/validation";

export type InquiryResult = {
  stored: boolean;
  error?: "invalid" | "database";
};

export async function submitInquiryAction(input: {
  locale: "id" | "en";
  name: string;
  company: string;
  email: string;
  phone: string;
  productSlug: string;
  message: string;
}): Promise<InquiryResult> {
  const parsed = inquirySchema.safeParse(input);

  if (!parsed.success) {
    return { stored: false, error: "invalid" };
  }

  if (!hasDatabase()) {
    return { stored: false, error: "database" };
  }

  try {
    await getPrisma().inquiry.create({
      data: {
        locale: parsed.data.locale === "id" ? Locale.ID : Locale.EN,
        name: parsed.data.name,
        company: parsed.data.company || null,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        productSlug: parsed.data.productSlug || null,
        message: parsed.data.message,
      },
    });

    return { stored: true };
  } catch (error) {
    console.error("Failed to store inquiry", error);
    return { stored: false, error: "database" };
  }
}
