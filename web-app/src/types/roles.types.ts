export type RoleSlug =
  | "admin"
  | "project_manager"
  | "editor"
  | "videographer"
  | "designer";

export interface Role {
  id: string;
  name: RoleSlug;
  description: string;
  created_at: string;
  updated_at: string;
}

export const ROLE_LABELS: Record<RoleSlug, string> = {
  admin: "Admin",
  project_manager: "Project Manager",
  editor: "Editor",
  videographer: "Videographer",
  designer: "Designer",
};
