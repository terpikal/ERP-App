import { createModuleRegistry } from "@erp/core";
import { hrisModuleConfig } from "@erp/module-hris";

export const moduleRegistry = createModuleRegistry([hrisModuleConfig]);

export function getRegisteredModules() {
  return moduleRegistry.listModules();
}

export function validateRegisteredModules() {
  return moduleRegistry.validate();
}

