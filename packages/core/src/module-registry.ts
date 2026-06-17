import { validateModuleContract, type ModuleContract, type ModuleKey } from "./module-contract";

export interface ModuleRegistry {
  listModules: () => ModuleContract[];
  getModule: (moduleKey: ModuleKey) => ModuleContract | null;
  validate: () => ModuleRegistryValidationResult;
}

export interface ModuleRegistryValidationResult {
  valid: boolean;
  errors: string[];
}

export function createModuleRegistry(modules: readonly ModuleContract[]): ModuleRegistry {
  const moduleMap = new Map<ModuleKey, ModuleContract>();

  for (const moduleConfig of modules) {
    moduleMap.set(moduleConfig.key, moduleConfig);
  }

  return {
    getModule(moduleKey) {
      return moduleMap.get(moduleKey) ?? null;
    },
    listModules() {
      return [...modules];
    },
    validate() {
      return validateModuleRegistry(modules);
    }
  };
}

export function validateModuleRegistry(modules: readonly ModuleContract[]): ModuleRegistryValidationResult {
  const errors: string[] = [];
  const seenModuleKeys = new Set<string>();

  for (const moduleConfig of modules) {
    if (seenModuleKeys.has(moduleConfig.key)) {
      errors.push(`Duplicate module key "${moduleConfig.key}".`);
    }

    seenModuleKeys.add(moduleConfig.key);

    const result = validateModuleContract(moduleConfig);
    errors.push(...result.errors);
  }

  return {
    errors,
    valid: errors.length === 0
  };
}

