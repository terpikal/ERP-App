import { describe, expect, it } from "vitest";

import { createModuleRegistry, validateModuleRegistry } from "./module-registry";
import type { ModuleContract } from "./module-contract";

const hrisModule = {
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
      permission: "hris.employee.read"
    }
  ],
  routes: [
    {
      path: "/app/hris/employees",
      label: "Employees",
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

describe("module registry", () => {
  it("loads and resolves registered modules by key", () => {
    const registry = createModuleRegistry([hrisModule]);

    expect(registry.listModules()).toEqual([hrisModule]);
    expect(registry.getModule("hris")).toEqual(hrisModule);
    expect(registry.validate()).toEqual({ errors: [], valid: true });
  });

  it("rejects duplicate module keys", () => {
    expect(validateModuleRegistry([hrisModule, hrisModule])).toEqual({
      errors: ['Duplicate module key "hris".'],
      valid: false
    });
  });
});

