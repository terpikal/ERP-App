"use server";

import { redirect } from "next/navigation";

import { requireAuthenticatedUser } from "@/features/auth/session";
import { createBusinessForOwner } from "@/features/business/service";
import {
  businessSetupInputSchema,
  getFirstBusinessValidationMessage
} from "@/features/business/validation";

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function createBusinessAction(formData: FormData) {
  const user = await requireAuthenticatedUser();
  const parsed = businessSetupInputSchema.safeParse({
    businessName: readFormValue(formData, "businessName"),
    industry: readFormValue(formData, "industry")
  });

  if (!parsed.success) {
    redirect(`/business/setup?error=${encodeURIComponent(getFirstBusinessValidationMessage(parsed.error))}`);
  }

  const { businessName, industry } = parsed.data;
  const result = await createBusinessForOwner({
    authUserId: user.authUserId,
    businessName,
    email: user.email,
    industry
  });

  redirect(`/business/${result.business.slug}`);
}
