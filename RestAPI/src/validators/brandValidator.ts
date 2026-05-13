import { z } from "zod";

export const createBrandSchema = z.object({
  name: z.string().min(1),
  countryOfOrigin: z.string().min(1),
  websiteUrl: z.string().url().optional(),
});

export const updateBrandSchema = createBrandSchema.partial();

export type CreateBrandInput = z.infer<typeof createBrandSchema>;
export type UpdateBrandInput = z.infer<typeof updateBrandSchema>;
