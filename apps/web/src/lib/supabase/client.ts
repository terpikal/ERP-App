"use client";

import { createBrowserClient } from "@supabase/ssr";

import { assertSupabasePublicEnv } from "@/lib/env";

export function createClient() {
  const { supabaseKey, supabaseUrl } = assertSupabasePublicEnv();

  return createBrowserClient(supabaseUrl, supabaseKey);
}
