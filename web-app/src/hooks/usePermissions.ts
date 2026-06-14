import { useAuthStore } from "@/stores/authStore";
import type { RoleSlug } from "@/types";

interface Permissions {
  // Role identity
  role: RoleSlug | null;
  isAdmin: boolean;
  isProjectManager: boolean;
  isEditor: boolean;
  isVideographer: boolean;
  isDesigner: boolean;

  // Feature-level permissions
  canManageTeam: boolean;        // Admin only
  canViewClients: boolean;       // Admin, Project Manager
  canManageClients: boolean;     // Admin, Project Manager
  canViewAllProjects: boolean;   // Admin, Project Manager
  canViewAssignedProjects: boolean; // All roles
  canManageInvoices: boolean;    // Admin, Project Manager
  canViewPayments: boolean;      // Admin, Project Manager
}

/**
 * Returns a stable set of permission booleans derived from the
 * authenticated user's role. Role is read from Zustand — no DB calls.
 *
 * Usage:
 *   const { canManageTeam } = usePermissions()
 */
export function usePermissions(): Permissions {
  const profile = useAuthStore((state) => state.profile);
  const role = (profile?.role?.name ?? null) as RoleSlug | null;

  const isAdmin = role === "admin";
  const isProjectManager = role === "project_manager";
  const isEditor = role === "editor";
  const isVideographer = role === "videographer";
  const isDesigner = role === "designer";

  const isSenior = isAdmin || isProjectManager;

  return {
    role,
    isAdmin,
    isProjectManager,
    isEditor,
    isVideographer,
    isDesigner,

    canManageTeam: isAdmin,
    canViewClients: isSenior,
    canManageClients: isSenior,
    canViewAllProjects: isSenior,
    canViewAssignedProjects: true, // all authenticated users
    canManageInvoices: isSenior,
    canViewPayments: isSenior,
  };
}
