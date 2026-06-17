import { describe, expect, it } from "vitest";

import { getSystemRoleDefinition, systemRoleDefinitions } from "./default-roles";

describe("default roles", () => {
  it("defines owner, admin, and member system roles", () => {
    expect(systemRoleDefinitions.map((role) => role.key)).toEqual(["owner", "admin", "member"]);
    expect(getSystemRoleDefinition("owner")?.isOwner).toBe(true);
  });

  it("keeps owner permission list empty because owner short-circuits permission checks", () => {
    expect(getSystemRoleDefinition("owner")?.permissions).toEqual([]);
  });
});

