import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types";

/**
 * Fetch a user's profile along with their assigned role.
 * Returns null if the profile does not exist yet.
 */
export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select(
      `
      *,
      role:roles(*)
      `,
    )
    .eq("id", userId)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null; // Row not found
    throw new Error(`Failed to fetch profile: ${error.message}`);
  }

  return data as Profile;
}

/**
 * Update a user's profile fields.
 */
export async function updateProfile(
  userId: string,
  updates: { full_name?: string; avatar_url?: string },
): Promise<void> {
  const supabase = createClient();

  const payload = {
  ...updates,
  updated_at: new Date().toISOString(),
};

const { error } = await supabase
  .from("profiles")
  .update(payload as never)
  .eq("id", userId);

  if (error) {
    throw new Error(`Failed to update profile: ${error.message}`);
  }
}
