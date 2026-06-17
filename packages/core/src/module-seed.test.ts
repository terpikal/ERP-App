import { describe, expect, it } from "vitest";

import type { ModuleContract } from "./module-contract";
import { createModuleSeedPlan } from "./module-seed";

const hrisModuleFixture = {
  key: "hris",
  name: "HRIS",
  description: "Human resource management module",
  routePrefix: "/app/hris",
  icon: "Users",
  permissions: ["hris.employee.read"],
  navigation: [
    {
      id: "hris.employees",
      label: "Employees",
      path: "/app/hris/employees",
      icon: "Users",
      permission: "hris.employee.read"
    }
  ],
  routes: [
    {
      path: "/app/hris",
      label: "HRIS",
      layout: "module",
      access: {
        requiresAuth: true,
        requiresBusiness: true,
        requiredMembershipStatus: "active",
        moduleKey: "hris",
        requiresActiveModule: true,
        permission: "hris.employee.read"
      }
    }
  ],
  activationRequirements: []
} satisfies ModuleContract;

describe("createModuleSeedPlan", () => {
  it("builds module and permission rows from registered modules", () => {
    const plan = createModuleSeedPlan({
      corePermissions: ["core.business.manage"],
      modules: [hrisModuleFixture]
    });

    expect(plan.modules).toEqual([
      {
        description: hrisModuleFixture.description,
        icon: hrisModuleFixture.icon,
        key: "hris",
        name: "HRIS",
        routePrefix: "/app/hris",
        status: "active"
      }
    ]);
    expect(plan.permissions.map((permission) => permission.key)).toEqual([
      "core.business.manage",
      "hris.employee.read"
    ]);
  });

  it("deduplicates permission rows", () => {
    const plan = createModuleSeedPlan({
      corePermissions: ["hris.employee.read"],
      modules: [hrisModuleFixture]
    });

    expect(plan.permissions).toHaveLength(1);
  });
});
