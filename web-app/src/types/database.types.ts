import type { RoleSlug } from "./roles.types";

// -------------------------------------------------------
// Raw database row types (mirror Supabase table columns)
// -------------------------------------------------------

export interface ProfileRow {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface RoleRow {
  id: string;
  name: RoleSlug;
  description: string;
  created_at: string;
  updated_at: string;
}

// -------------------------------------------------------
// Enriched application-level types
// -------------------------------------------------------

export interface Profile extends ProfileRow {
  role: RoleRow | null;
}

// -------------------------------------------------------
// Supabase Database schema type (used with createClient<Database>)
// -------------------------------------------------------

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: Omit<ProfileRow, "created_at" | "updated_at"> &
          Partial<Pick<ProfileRow, "created_at" | "updated_at">>;
        Update: Partial<Omit<ProfileRow, "id">>;
      };
      roles: {
        Row: RoleRow;
        Insert: Omit<RoleRow, "created_at" | "updated_at"> &
          Partial<Pick<RoleRow, "created_at" | "updated_at">>;
        Update: Partial<Omit<RoleRow, "id">>;
      };
    };
    Views: {};
    Functions: {};
    Enums: {
      role_slug: RoleSlug;
    };
  };
}
