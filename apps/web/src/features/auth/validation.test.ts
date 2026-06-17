import { describe, expect, it } from "vitest";

import { loginInputSchema, registerInputSchema } from "./validation";

describe("auth validation", () => {
  it("normalizes register email and accepts valid owner input", () => {
    const result = registerInputSchema.parse({
      displayName: "Owner ERP",
      email: " OWNER@ERP.test ",
      password: "password123"
    });

    expect(result).toEqual({
      displayName: "Owner ERP",
      email: "owner@erp.test",
      password: "password123"
    });
  });

  it("rejects short register passwords", () => {
    const result = registerInputSchema.safeParse({
      email: "owner@erp.test",
      password: "short"
    });

    expect(result.success).toBe(false);
  });

  it("requires login password and normalizes login email", () => {
    const result = loginInputSchema.safeParse({
      email: " OWNER@ERP.test ",
      password: "secret"
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("owner@erp.test");
    }
  });
});

