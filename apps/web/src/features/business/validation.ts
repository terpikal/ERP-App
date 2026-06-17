import { z } from "zod";

export const businessSetupInputSchema = z.object({
  businessName: z.string().trim().min(1, "Business name wajib diisi."),
  industry: z.string().trim().optional()
});

export type BusinessSetupInput = z.infer<typeof businessSetupInputSchema>;

export function slugifyBusinessName(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function buildBusinessSlugCandidate(baseName: string, index: number) {
  const baseSlug = slugifyBusinessName(baseName) || "business";
  return index === 0 ? baseSlug : `${baseSlug}-${index + 1}`;
}

export function getFirstBusinessValidationMessage(error: z.ZodError) {
  return error.issues[0]?.message ?? "Business setup tidak valid.";
}

