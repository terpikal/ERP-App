import { and, asc, eq } from "drizzle-orm";

import {
  coreBusinesses,
  coreMemberships,
  coreUsers
} from "@erp/database";

import { getDatabase } from "@/lib/database";
import { buildBusinessSlugCandidate } from "@/features/business/validation";
import {
  assignSystemRoleToMembership,
  ensureDefaultRolesForBusiness
} from "@/features/access/default-roles";

export interface EnsureCoreUserInput {
  authUserId: string;
  email: string;
  displayName?: string;
}

export interface CreateBusinessInput extends EnsureCoreUserInput {
  businessName: string;
  industry?: string;
}

export interface ActiveBusinessContext {
  business: {
    id: number;
    name: string;
    slug: string;
    industry: string | null;
  };
  membership: {
    id: number;
    status: "active" | "invited" | "removed" | "suspended";
  };
}

async function createUniqueBusinessSlug(name: string) {
  const db = getDatabase();

  for (let index = 0; index < 20; index += 1) {
    const slug = buildBusinessSlugCandidate(name, index);
    const [existing] = await db
      .select({ id: coreBusinesses.id })
      .from(coreBusinesses)
      .where(eq(coreBusinesses.slug, slug))
      .limit(1);

    if (!existing) {
      return slug;
    }
  }

  return `${buildBusinessSlugCandidate(name, 0)}-${Date.now()}`;
}

export async function ensureCoreUser(input: EnsureCoreUserInput) {
  const db = getDatabase();
  const [user] = await db
    .insert(coreUsers)
    .values({
      authUserId: input.authUserId,
      displayName: input.displayName || input.email,
      email: input.email,
      status: "active"
    })
    .onConflictDoUpdate({
      set: {
        displayName: input.displayName || input.email,
        email: input.email,
        status: "active"
      },
      target: coreUsers.authUserId
    })
    .returning();

  return user;
}

export async function createBusinessForOwner(input: CreateBusinessInput) {
  const db = getDatabase();
  const slug = await createUniqueBusinessSlug(input.businessName);

  const result = await db.transaction(async (tx) => {
    const [user] = await tx
      .insert(coreUsers)
      .values({
        authUserId: input.authUserId,
        displayName: input.displayName || input.email,
        email: input.email,
        status: "active"
      })
      .onConflictDoUpdate({
        set: {
          displayName: input.displayName || input.email,
          email: input.email,
          status: "active"
        },
        target: coreUsers.authUserId
      })
      .returning();

    if (!user) {
      throw new Error("Core user could not be created.");
    }

    const [business] = await tx
      .insert(coreBusinesses)
      .values({
        industry: input.industry || null,
        name: input.businessName,
        slug
      })
      .returning();

    if (!business) {
      throw new Error("Business could not be created.");
    }

    const [membership] = await tx
      .insert(coreMemberships)
      .values({
        businessId: business.id,
        joinedAt: new Date(),
        status: "active",
        userId: user.id
      })
      .returning();

    if (!membership) {
      throw new Error("Owner membership could not be created.");
    }

    return {
      business,
      membership,
      user
    };
  });

  await ensureDefaultRolesForBusiness({ businessId: result.business.id });
  const ownerRole = await assignSystemRoleToMembership({
    businessId: result.business.id,
    membershipId: result.membership.id,
    roleKey: "owner"
  });

  return {
    ...result,
    ownerRole
  };
}

export async function resolveActiveBusinessForAuthUser(authUserId: string): Promise<ActiveBusinessContext | null> {
  const db = getDatabase();
  const [activeBusiness] = await db
    .select({
      businessId: coreBusinesses.id,
      industry: coreBusinesses.industry,
      membershipId: coreMemberships.id,
      membershipStatus: coreMemberships.status,
      name: coreBusinesses.name,
      slug: coreBusinesses.slug
    })
    .from(coreUsers)
    .innerJoin(coreMemberships, eq(coreMemberships.userId, coreUsers.id))
    .innerJoin(coreBusinesses, eq(coreBusinesses.id, coreMemberships.businessId))
    .where(and(eq(coreUsers.authUserId, authUserId), eq(coreMemberships.status, "active")))
    .orderBy(asc(coreMemberships.joinedAt), asc(coreMemberships.createdAt))
    .limit(1);

  if (!activeBusiness) {
    return null;
  }

  return {
    business: {
      id: activeBusiness.businessId,
      industry: activeBusiness.industry,
      name: activeBusiness.name,
      slug: activeBusiness.slug
    },
    membership: {
      id: activeBusiness.membershipId,
      status: activeBusiness.membershipStatus as ActiveBusinessContext["membership"]["status"]
    }
  };
}
