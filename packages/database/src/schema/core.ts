import { sql } from "drizzle-orm";
import {
  bigint,
  bigserial,
  boolean,
  check,
  index,
  pgTable,
  text,
  timestamp,
  uniqueIndex
} from "drizzle-orm/pg-core";

import { timestamps } from "./common";

export const coreUsers = pgTable(
  "core_users",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    authUserId: text("auth_user_id").notNull(),
    email: text("email").notNull(),
    displayName: text("display_name"),
    avatarUrl: text("avatar_url"),
    status: text("status").notNull().default("active"),
    ...timestamps
  },
  (table) => ({
    authUserIdIdx: uniqueIndex("core_users_auth_user_id_idx").on(table.authUserId),
    emailIdx: uniqueIndex("core_users_email_idx").on(table.email),
    statusCheck: check("core_users_status_check", sql`${table.status} in ('active', 'invited', 'suspended', 'disabled')`)
  })
);

export const coreBusinesses = pgTable(
  "core_businesses",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    industry: text("industry"),
    planKey: text("plan_key").notNull().default("trial"),
    subscriptionStatus: text("subscription_status").notNull().default("trialing"),
    trialEndsAt: timestamp("trial_ends_at", { withTimezone: true }),
    ...timestamps
  },
  (table) => ({
    slugIdx: uniqueIndex("core_businesses_slug_idx").on(table.slug),
    planStatusIdx: index("core_businesses_plan_status_idx").on(table.planKey, table.subscriptionStatus),
    subscriptionStatusCheck: check(
      "core_businesses_subscription_status_check",
      sql`${table.subscriptionStatus} in ('trialing', 'active', 'past_due', 'paused', 'cancelled')`
    )
  })
);

export const coreMemberships = pgTable(
  "core_memberships",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    businessId: bigint("business_id", { mode: "number" })
      .notNull()
      .references(() => coreBusinesses.id, { onDelete: "cascade" }),
    userId: bigint("user_id", { mode: "number" })
      .notNull()
      .references(() => coreUsers.id, { onDelete: "cascade" }),
    status: text("status").notNull().default("active"),
    joinedAt: timestamp("joined_at", { withTimezone: true }),
    ...timestamps
  },
  (table) => ({
    businessUserIdx: uniqueIndex("core_memberships_business_user_idx").on(table.businessId, table.userId),
    userStatusIdx: index("core_memberships_user_status_idx").on(table.userId, table.status),
    businessStatusIdx: index("core_memberships_business_status_idx").on(table.businessId, table.status),
    statusCheck: check(
      "core_memberships_status_check",
      sql`${table.status} in ('invited', 'active', 'suspended', 'removed')`
    )
  })
);

export const coreRoles = pgTable(
  "core_roles",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    businessId: bigint("business_id", { mode: "number" })
      .notNull()
      .references(() => coreBusinesses.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    isSystem: boolean("is_system").notNull().default(false),
    ...timestamps
  },
  (table) => ({
    businessKeyIdx: uniqueIndex("core_roles_business_key_idx").on(table.businessId, table.key),
    businessIdx: index("core_roles_business_id_idx").on(table.businessId)
  })
);

export const corePermissions = pgTable(
  "core_permissions",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    key: text("key").notNull(),
    moduleKey: text("module_key").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    ...timestamps
  },
  (table) => ({
    keyIdx: uniqueIndex("core_permissions_key_idx").on(table.key),
    moduleKeyIdx: index("core_permissions_module_key_idx").on(table.moduleKey)
  })
);

export const coreRolePermissions = pgTable(
  "core_role_permissions",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    roleId: bigint("role_id", { mode: "number" })
      .notNull()
      .references(() => coreRoles.id, { onDelete: "cascade" }),
    permissionId: bigint("permission_id", { mode: "number" })
      .notNull()
      .references(() => corePermissions.id, { onDelete: "cascade" }),
    ...timestamps
  },
  (table) => ({
    rolePermissionIdx: uniqueIndex("core_role_permissions_role_permission_idx").on(table.roleId, table.permissionId),
    permissionIdx: index("core_role_permissions_permission_id_idx").on(table.permissionId)
  })
);

export const coreUserRoles = pgTable(
  "core_user_roles",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    membershipId: bigint("membership_id", { mode: "number" })
      .notNull()
      .references(() => coreMemberships.id, { onDelete: "cascade" }),
    roleId: bigint("role_id", { mode: "number" })
      .notNull()
      .references(() => coreRoles.id, { onDelete: "cascade" }),
    ...timestamps
  },
  (table) => ({
    membershipRoleIdx: uniqueIndex("core_user_roles_membership_role_idx").on(table.membershipId, table.roleId),
    roleIdx: index("core_user_roles_role_id_idx").on(table.roleId)
  })
);

export const coreModules = pgTable(
  "core_modules",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    key: text("key").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    routePrefix: text("route_prefix").notNull(),
    icon: text("icon"),
    status: text("status").notNull().default("active"),
    ...timestamps
  },
  (table) => ({
    keyIdx: uniqueIndex("core_modules_key_idx").on(table.key),
    statusIdx: index("core_modules_status_idx").on(table.status),
    statusCheck: check("core_modules_status_check", sql`${table.status} in ('active', 'inactive', 'deprecated')`)
  })
);

export const coreBusinessModules = pgTable(
  "core_business_modules",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    businessId: bigint("business_id", { mode: "number" })
      .notNull()
      .references(() => coreBusinesses.id, { onDelete: "cascade" }),
    moduleId: bigint("module_id", { mode: "number" })
      .notNull()
      .references(() => coreModules.id, { onDelete: "cascade" }),
    status: text("status").notNull().default("active"),
    activatedAt: timestamp("activated_at", { withTimezone: true }),
    deactivatedAt: timestamp("deactivated_at", { withTimezone: true }),
    ...timestamps
  },
  (table) => ({
    businessModuleIdx: uniqueIndex("core_business_modules_business_module_idx").on(table.businessId, table.moduleId),
    businessStatusIdx: index("core_business_modules_business_status_idx").on(table.businessId, table.status),
    moduleIdx: index("core_business_modules_module_id_idx").on(table.moduleId),
    statusCheck: check(
      "core_business_modules_status_check",
      sql`${table.status} in ('active', 'inactive', 'trial', 'locked')`
    )
  })
);

export const coreInvitations = pgTable(
  "core_invitations",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    businessId: bigint("business_id", { mode: "number" })
      .notNull()
      .references(() => coreBusinesses.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    status: text("status").notNull().default("pending"),
    invitedByUserId: bigint("invited_by_user_id", { mode: "number" }).references(() => coreUsers.id, {
      onDelete: "set null"
    }),
    acceptedByUserId: bigint("accepted_by_user_id", { mode: "number" }).references(() => coreUsers.id, {
      onDelete: "set null"
    }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    acceptedAt: timestamp("accepted_at", { withTimezone: true }),
    ...timestamps
  },
  (table) => ({
    businessEmailIdx: index("core_invitations_business_email_idx").on(table.businessId, table.email),
    businessStatusIdx: index("core_invitations_business_status_idx").on(table.businessId, table.status),
    invitedByIdx: index("core_invitations_invited_by_user_id_idx").on(table.invitedByUserId),
    acceptedByIdx: index("core_invitations_accepted_by_user_id_idx").on(table.acceptedByUserId),
    statusCheck: check(
      "core_invitations_status_check",
      sql`${table.status} in ('pending', 'accepted', 'expired', 'revoked')`
    )
  })
);
