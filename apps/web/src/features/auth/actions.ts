"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { ensureCoreUser } from "@/features/business/service";
import {
  getFirstValidationMessage,
  loginInputSchema,
  registerInputSchema
} from "@/features/auth/validation";

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function redirectWithError(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

export async function registerAction(formData: FormData) {
  const parsed = registerInputSchema.safeParse({
    displayName: readFormValue(formData, "displayName"),
    email: readFormValue(formData, "email"),
    password: readFormValue(formData, "password")
  });

  if (!parsed.success) {
    redirectWithError("/register", getFirstValidationMessage(parsed.error));
  }

  const { displayName, email, password } = parsed.data;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName || email
      }
    }
  });

  if (error) {
    redirectWithError("/register", error.message);
  }

  if (data.user) {
    await ensureCoreUser({
      authUserId: data.user.id,
      displayName: displayName || email,
      email
    });
  }

  redirect("/business/setup");
}

export async function loginAction(formData: FormData) {
  const parsed = loginInputSchema.safeParse({
    email: readFormValue(formData, "email"),
    password: readFormValue(formData, "password")
  });

  if (!parsed.success) {
    redirectWithError("/login", getFirstValidationMessage(parsed.error));
  }

  const { email, password } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    redirectWithError("/login", error.message);
  }

  redirect("/business/setup");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
