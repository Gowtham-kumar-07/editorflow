import type { Profile } from "@/types";

export interface TeamMember {
  id: string;
  user_id: string;
  role_id: string;
  invited_by: string;
  created_at: string;
  updated_at: string;
  profile: Profile;
}
