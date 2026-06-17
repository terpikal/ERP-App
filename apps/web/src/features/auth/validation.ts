import { z } from "zod";

export const registerInputSchema = z.object({
  displayName: z.string().trim().optional(),
  email: z.string().trim().email("Email tidak valid.").transform((value) => value.toLowerCase()),
  password: z.string().min(8, "Password minimal 8 karakter.")
});

export const loginInputSchema = z.object({
  email: z.string().trim().email("Email tidak valid.").transform((value) => value.toLowerCase()),
  password: z.string().min(1, "Password wajib diisi.")
});

export type RegisterInput = z.infer<typeof registerInputSchema>;
export type LoginInput = z.infer<typeof loginInputSchema>;

export function getFirstValidationMessage(error: z.ZodError) {
  return error.issues[0]?.message ?? "Input tidak valid.";
}

