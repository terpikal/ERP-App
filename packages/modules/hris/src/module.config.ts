import type { ModuleContract } from "@erp/core";

export const hrisModuleConfig = {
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
    },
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
