import { describe, expect, it } from "vitest";

import { validateModuleContract, type ModuleContract } from "./module-contract";
import type { RouteMetadata } from "./route-contract";

const employeeRoute = {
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
} satisfies RouteMetadata;

const validModule = {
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
  routes: [employeeRoute],
  activationRequirements: []
} satisfies ModuleContract;

describe("module contract", () => {
  it("accepts a valid module config", () => {
    expect(validateModuleContract(validModule)).toEqual({
      errors: [],
      valid: true
    });
  });

  it("rejects mismatched route prefix and permission module", () => {
    const result = validateModuleContract({
      ...validModule,
      permissions: ["core.employee.read"],
      routePrefix: "/app/people"
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Module routePrefix must be /app/hris.");
    expect(result.errors).toContain('Permission "core.employee.read" must start with module key "hris".');
  });

  it("rejects routes that skip required guards", () => {
    const result = validateModuleContract({
      ...validModule,
      routes: [
        {
          ...employeeRoute,
          access: {
            requiresAuth: true,
            moduleKey: "hris"
          }
        }
      ]
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Route "/app/hris/employees" must require business context.');
    expect(result.errors).toContain('Route "/app/hris/employees" must require active module.');
  });
});
