import { describe, expect, it } from "vitest";

import {
  buildPermissionKey,
  groupPermissionKeysByModule,
  isPermissionKey,
  parsePermissionKey
} from "./permission-contract";

describe("permission contract", () => {
  it("parses module.resource.action permission keys", () => {
    expect(parsePermissionKey("core.module.activate")).toEqual({
      action: "activate",
      moduleKey: "core",
      resourceKey: "module"
    });
  });

  it("rejects unknown actions and malformed keys", () => {
    expect(isPermissionKey("core.module.activate")).toBe(true);
    expect(isPermissionKey("core.module.publish")).toBe(false);
    expect(isPermissionKey("core.module")).toBe(false);
    expect(isPermissionKey("Core.module.read")).toBe(false);
  });

  it("builds and groups permission keys by module", () => {
    const permissionKey = buildPermissionKey({
      action: "read",
      moduleKey: "hris",
      resourceKey: "employee"
    });

    expect(permissionKey).toBe("hris.employee.read");
    expect(
      groupPermissionKeysByModule([
        "core.module.read",
        "core.module.activate",
        permissionKey
      ])
    ).toEqual({
      core: ["core.module.read", "core.module.activate"],
      hris: ["hris.employee.read"]
    });
  });
});

