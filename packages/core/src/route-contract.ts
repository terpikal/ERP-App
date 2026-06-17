import type { PermissionKey } from "./permission-contract";

export type RouteLayout = "public" | "auth" | "app" | "module";
export type RouteMembershipStatus = "active" | "invited" | "suspended" | "removed";

export interface RouteAccessRequirement {
  requiresAuth: boolean;
  requiresBusiness?: boolean;
  requiredMembershipStatus?: RouteMembershipStatus;
  moduleKey?: string;
  requiresActiveModule?: boolean;
  permission?: PermissionKey;
}

export interface RouteMetadata {
  path: `/${string}`;
  label: string;
  layout: RouteLayout;
  access: RouteAccessRequirement;
}

export const publicRoute = (path: `/${string}`, label: string): RouteMetadata => ({
  access: {
    requiresAuth: false
  },
  label,
  layout: "public",
  path
});

export const authenticatedRoute = (
  path: `/${string}`,
  label: string,
  access?: Omit<RouteAccessRequirement, "requiresAuth">
): RouteMetadata => ({
  access: {
    requiresAuth: true,
    ...access
  },
  label,
  layout: access?.moduleKey ? "module" : "app",
  path
});

