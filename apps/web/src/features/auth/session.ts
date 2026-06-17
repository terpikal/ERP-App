import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export interface AuthenticatedUser {
  authUserId: string;
  email: string;
}

function readClaimString(claims: Record<string, unknown>, key: string) {
  const value = claims[key];
  return typeof value === "string" ? value : null;
}

export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  let supabase: Awaited<ReturnType<typeof createClient>>;

  try {
    supabase = await createClient();
  } catch (error) {
    if (error instanceof Error && error.message.includes("NEXT_PUBLIC_SUPABASE")) {
      return null;
    }

    throw error;
  }

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    return null;
  }

  const claims = data.claims as Record<string, unknown>;
  const authUserId = readClaimString(claims, "sub");
  const email = readClaimString(claims, "email");

  if (!authUserId || !email) {
    return null;
  }

  return {
    authUserId,
    email
  };
}

export async function requireAuthenticatedUser() {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}
