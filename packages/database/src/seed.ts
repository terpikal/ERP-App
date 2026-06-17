import { sql } from "drizzle-orm";

import { createDatabaseConnection } from "./client";
import { coreModules, corePermissions } from "./schema/index";

interface RuntimeSeedDependencies {
  corePermissionKeys: readonly string[];
  createModuleSeedPlan: (input: { corePermissions: readonly string[]; modules: readonly unknown[] }) => {
    modules: {
      key: string;
      name: string;
      description: string | null;
      routePrefix: string;
      icon: string | null;
      status: "active";
    }[];
    permissions: {
      key: string;
      moduleKey: string;
      name: string;
      description: string | null;
    }[];
  };
  hrisModuleConfig: unknown;
}

const seed = async () => {
  const seedPlan = await createDatabaseSeedPlan();

  if (!process.env.DATABASE_URL) {
    console.log(
      `Seed skipped: DATABASE_URL is not set. Planned ${seedPlan.modules.length} modules and ${seedPlan.permissions.length} permissions.`
    );
    return;
  }

  const connection = createDatabaseConnection();

  try {
    await connection.db
      .insert(coreModules)
      .values(seedPlan.modules)
      .onConflictDoUpdate({
        set: {
          description: sqlExcluded("description"),
          icon: sqlExcluded("icon"),
          name: sqlExcluded("name"),
          routePrefix: sqlExcluded("route_prefix"),
          status: sqlExcluded("status"),
          updatedAt: new Date()
        },
        target: coreModules.key
      });

    await connection.db
      .insert(corePermissions)
      .values(seedPlan.permissions)
      .onConflictDoUpdate({
        set: {
          description: sqlExcluded("description"),
          moduleKey: sqlExcluded("module_key"),
          name: sqlExcluded("name"),
          updatedAt: new Date()
        },
        target: corePermissions.key
      });

    console.log(`Seeded ${seedPlan.modules.length} modules and ${seedPlan.permissions.length} permissions.`);
  } finally {
    await connection.close();
  }
};

export async function createDatabaseSeedPlan() {
  const { corePermissionKeys, createModuleSeedPlan, hrisModuleConfig } = await loadSeedDependencies();

  return createModuleSeedPlan({
    corePermissions: corePermissionKeys,
    modules: [hrisModuleConfig]
  });
}

async function loadSeedDependencies(): Promise<RuntimeSeedDependencies> {
  const corePackageName = "@erp/core";
  const hrisPackageName = "@erp/module-hris";
  const core = (await import(corePackageName)) as Pick<
    RuntimeSeedDependencies,
    "corePermissionKeys" | "createModuleSeedPlan"
  >;
  const hris = (await import(hrisPackageName)) as Pick<RuntimeSeedDependencies, "hrisModuleConfig">;

  return {
    corePermissionKeys: core.corePermissionKeys,
    createModuleSeedPlan: core.createModuleSeedPlan,
    hrisModuleConfig: hris.hrisModuleConfig
  };
}

function sqlExcluded(columnName: string) {
  return sql.raw(`excluded.${columnName}`);
}

await seed();
