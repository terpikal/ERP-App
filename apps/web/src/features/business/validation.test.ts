import { describe, expect, it } from "vitest";

import {
  buildBusinessSlugCandidate,
  businessSetupInputSchema,
  slugifyBusinessName
} from "./validation";

describe("business setup validation", () => {
  it("accepts business setup input and trims values", () => {
    const result = businessSetupInputSchema.parse({
      businessName: "  PT Contoh ERP  ",
      industry: " retail "
    });

    expect(result).toEqual({
      businessName: "PT Contoh ERP",
      industry: "retail"
    });
  });

  it("rejects empty business name", () => {
    const result = businessSetupInputSchema.safeParse({
      businessName: "   ",
      industry: "retail"
    });

    expect(result.success).toBe(false);
  });

  it("creates stable slug candidates", () => {
    expect(slugifyBusinessName("PT Contoh ERP!")).toBe("pt-contoh-erp");
    expect(buildBusinessSlugCandidate("PT Contoh ERP!", 0)).toBe("pt-contoh-erp");
    expect(buildBusinessSlugCandidate("PT Contoh ERP!", 1)).toBe("pt-contoh-erp-2");
    expect(buildBusinessSlugCandidate("!!!", 0)).toBe("business");
  });
});

